"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  DEBATES,
  PARTS,
  READING,
  STEPS,
  SUMMARY,
  VERDICT_LABEL,
  type Verdict,
} from "./content";

const N = STEPS.length;
/** Progress saved without a sign-in. Signed-in progress is kept under LOCAL_KEY:<email>. */
const LOCAL_KEY = "mc-session-v2";
/** Set once anyone has signed in on this browser */
const SIGNED_IN_KEY = "mc-session-signed-in";
const API = "/api/mc-progress";

/* ---------- Progress store (localStorage, synced to the login when available) ---------- */

type Progress = {
  /** chosen answer per step */
  a: Record<string, number>;
  /** current verdict per step */
  v: Record<string, Verdict>;
  /** true once a step has been marked unsure or broken */
  doubt: Record<string, boolean>;
  /** sticking points explored per step */
  r: Record<string, number[]>;
  /** own-words notes per step */
  note: Record<string, string>;
  /** last change, ms */
  t: number;
};

type Sync = {
  /**
   * expired: signed out while reading, or before loading (then email is empty)
   * switched: someone else signed in from another tab
   * offline: a signed-in browser couldn't reach the progress service
   */
  mode: "checking" | "cloud" | "local" | "expired" | "switched" | "offline";
  email: string;
  status: "idle" | "saving" | "saved" | "error";
};

type Snapshot = {
  p: Progress;
  sync: Sync;
  /** progress found in this browser from before sign-in, which may not be this person's */
  claim: Progress | null;
};

const EMPTY: Progress = { a: {}, v: {}, doubt: {}, r: {}, note: {}, t: 0 };
const SERVER_SNAPSHOT: Snapshot = {
  p: EMPTY,
  sync: { mode: "checking", email: "", status: "idle" },
  claim: null,
};

const isVerdict = (x: unknown): x is Verdict => x === "h" || x === "u" || x === "b";

function sanitize(x: unknown): Progress {
  if (!x || typeof x !== "object") return EMPTY;
  const o = x as Record<string, unknown>;
  const rec = (k: string): Record<string, unknown> =>
    o[k] && typeof o[k] === "object" ? (o[k] as Record<string, unknown>) : {};
  const a: Record<string, number> = {};
  for (const [k, val] of Object.entries(rec("a"))) if (typeof val === "number") a[k] = val;
  const v: Record<string, Verdict> = {};
  for (const [k, val] of Object.entries(rec("v"))) if (isVerdict(val)) v[k] = val;
  const doubt: Record<string, boolean> = {};
  for (const [k, val] of Object.entries(rec("doubt"))) if (val === true) doubt[k] = true;
  const r: Record<string, number[]> = {};
  for (const [k, val] of Object.entries(rec("r")))
    if (Array.isArray(val)) r[k] = val.filter((n): n is number => typeof n === "number");
  const note: Record<string, string> = {};
  for (const [k, val] of Object.entries(rec("note")))
    if (typeof val === "string") note[k] = val.slice(0, 4000);
  return { a, v, doubt, r, note, t: typeof o.t === "number" ? o.t : 0 };
}

const hasContent = (p: Progress) =>
  [p.a, p.v, p.note].some((rec) => Object.keys(rec).length > 0);

let snap: Snapshot = SERVER_SNAPSHOT;
/** Where this person's progress is saved; null until we know who is reading */
let storeKey: string | null = null;
const listeners = new Set<() => void>();
let syncStarted = false;
let pushTimer: ReturnType<typeof setTimeout> | undefined;

function readLocal(key: string): Progress {
  try {
    return sanitize(JSON.parse(localStorage.getItem(key) || "null"));
  } catch {
    return EMPTY;
  }
}

function writeLocal(p: Progress) {
  if (!storeKey) return;
  try {
    localStorage.setItem(storeKey, JSON.stringify(p));
  } catch {
    // Storage can be unavailable (private mode); the session still works for this visit.
  }
}

function removeLocal(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nothing was saved if storage is unavailable.
  }
}

function getSnapshot(): Snapshot {
  return snap;
}

function emit(next: Snapshot) {
  snap = next;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

function setSync(patch: Partial<Sync>) {
  const s = getSnapshot();
  emit({ ...s, sync: { ...s.sync, ...patch } });
}

function commit(update: (p: Progress) => Progress) {
  if (!storeKey) return;
  const s = getSnapshot();
  const p = { ...update(s.p), t: Date.now() };
  writeLocal(p);
  emit({ ...s, p, claim: null });
  schedulePush();
}

function schedulePush() {
  if (getSnapshot().sync.mode !== "cloud") return;
  clearTimeout(pushTimer);
  setSync({ status: "saving" });
  pushTimer = setTimeout(push, 900);
}

async function push() {
  try {
    const res = await fetch(API, {
      method: "PUT",
      credentials: "same-origin",
      redirect: "manual",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: getSnapshot().sync.email, data: getSnapshot().p }),
    });
    if (res.status === 409) {
      setSync({ mode: "switched", status: "error" });
      return;
    }
    if (res.type === "opaqueredirect" || res.status === 401) {
      setSync({ mode: "expired", status: "error" });
      return;
    }
    setSync({ status: res.ok ? "saved" : "error" });
  } catch {
    setSync({ status: "error" });
  }
}

/** No sign-in service here (local dev, or not configured yet): keep progress on this device. */
function openOnDevice() {
  storeKey = LOCAL_KEY;
  emit({ p: readLocal(LOCAL_KEY), sync: { mode: "local", email: "", status: "idle" }, claim: null });
}

/** We can't tell who is reading. If people sign in on this browser, don't guess. */
function openUnknown() {
  let signedInBefore = false;
  try {
    signedInBefore = localStorage.getItem(SIGNED_IN_KEY) === "1";
  } catch {
    // Storage unavailable: nothing saved here to mix up.
  }
  if (signedInBefore) setSync({ mode: "offline" });
  else openOnDevice();
}

function openAccount(email: string, remote: Progress) {
  storeKey = `${LOCAL_KEY}:${email}`;
  const mine = readLocal(storeKey);
  const p = remote.t > mine.t ? remote : mine;
  try {
    localStorage.setItem(SIGNED_IN_KEY, "1");
  } catch {
    // Storage unavailable: progress still saves to the login.
  }
  writeLocal(p);
  const unclaimed = p.t === 0 ? readLocal(LOCAL_KEY) : EMPTY;
  emit({
    p,
    sync: { mode: "cloud", email, status: "saved" },
    claim: hasContent(unclaimed) ? unclaimed : null,
  });
  if (mine.t > remote.t) schedulePush();
}

function claimProgress() {
  const { claim } = getSnapshot();
  if (!claim) return;
  commit(() => claim);
  removeLocal(LOCAL_KEY);
}

function dismissClaim() {
  emit({ ...getSnapshot(), claim: null });
}

/** Leave no copy behind on a shared browser, unless it hasn't reached the login yet. */
function forgetOnSignOut() {
  const { sync } = getSnapshot();
  if (storeKey && sync.mode === "cloud" && sync.status === "saved") removeLocal(storeKey);
}

async function startSync() {
  if (syncStarted) return;
  syncStarted = true;
  try {
    const res = await fetch(API, {
      credentials: "same-origin",
      cache: "no-store",
      redirect: "manual",
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (res.type === "opaqueredirect" || res.status === 401) {
      setSync({ mode: "expired" });
      return;
    }
    const isJson = (res.headers.get("content-type") || "").includes("application/json");
    if (res.status === 404 || (res.ok && !isJson)) {
      openOnDevice();
      return;
    }
    const body = (await res.json()) as { email?: unknown; data?: unknown; error?: unknown };
    if (body.error === "not_configured") openOnDevice();
    else if (res.ok && typeof body.email === "string" && body.email)
      openAccount(body.email, sanitize(body.data));
    else openUnknown();
  } catch {
    openUnknown();
  }
}

function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot, () => SERVER_SNAPSHOT);
}

/* ---------- Chain structure ---------- */

const DOWN: Record<number, number[]> = (() => {
  const direct: Record<number, number[]> = {};
  STEPS.forEach((s, i) =>
    s.dep.forEach((d) => {
      (direct[d] ||= []).push(i + 1);
    }),
  );
  const out: Record<number, number[]> = {};
  for (let n = 1; n <= N; n++) {
    const seen = new Set<number>();
    const stack = [...(direct[n] || [])];
    while (stack.length) {
      const m = stack.pop() as number;
      if (seen.has(m)) continue;
      seen.add(m);
      stack.push(...(direct[m] || []));
    }
    out[n] = [...seen].sort((x, y) => x - y);
  }
  return out;
})();

function brokenSteps(p: Progress) {
  const out: number[] = [];
  for (let n = 1; n <= N; n++) if (p.v[n] === "b") out.push(n);
  return out;
}

function hangingFrom(p: Progress, n: number) {
  return brokenSteps(p).filter((b) => DOWN[b].includes(n));
}

/** Held after a doubt the reader actually dug into: opened a sticking point or wrote their own */
const reinforced = (p: Progress, n: number) =>
  p.v[n] === "h" && !!p.doubt[n] && ((p.r[n] || []).length > 0 || !!p.note[n]?.trim());

function firstOpen(p: Progress) {
  for (let n = 1; n <= N; n++) if (!p.v[n]) return n;
  return 0;
}

function partSteps(pi: number) {
  return STEPS.map((s, i) => (s.p === pi ? i + 1 : 0)).filter(Boolean);
}

const list = (xs: (string | number)[]) =>
  xs.length < 3 ? xs.join(" and ") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;

/* ---------- Read aloud ---------- */

const noSubscribe = () => () => {};

function useSpeech() {
  const supported = useSyncExternalStore(
    noSubscribe,
    () => "speechSynthesis" in window,
    () => false,
  );
  const [speaking, setSpeaking] = useState(false);
  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);
  const speak = useCallback((text: string) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  }, []);
  useEffect(
    () => () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    },
    [],
  );
  return { supported, speaking, speak, stop };
}

/* ---------- Views ---------- */

type Phase = "ask" | "learn" | "judge" | "dig" | "deep" | "own";
type View =
  | { k: "home" }
  | { k: "step"; n: number; ph: Phase; ri?: number }
  | { k: "part"; p: number }
  | { k: "chain" };

/* The current card lives in the URL hash, so Back, Forward and reload all land on the right card. */

const PHASES: Phase[] = ["ask", "learn", "judge", "dig", "deep", "own"];

function toHash(v: View) {
  if (v.k === "home") return "";
  if (v.k === "chain") return "#chain";
  if (v.k === "part") return `#part-${v.p + 1}`;
  return `#step-${v.n}-${v.ph}${v.ph === "deep" ? `-${(v.ri ?? 0) + 1}` : ""}`;
}

function fromHash(hash: string): View {
  if (hash === "#chain") return { k: "chain" };
  const part = /^#part-(\d+)$/.exec(hash);
  if (part && PARTS[Number(part[1]) - 1]) return { k: "part", p: Number(part[1]) - 1 };
  const step = /^#step-(\d+)-([a-z]+)(?:-(\d+))?$/.exec(hash);
  if (step) {
    const n = Number(step[1]);
    const ph = PHASES.find((x) => x === step[2]);
    if (STEPS[n - 1] && ph) {
      if (ph !== "deep") return { k: "step", n, ph };
      const ri = Number(step[3] ?? 0) - 1;
      return STEPS[n - 1].d[ri] ? { k: "step", n, ph, ri } : { k: "step", n, ph: "dig" };
    }
  }
  return { k: "home" };
}

const hashListeners = new Set<() => void>();

function subscribeHash(l: () => void) {
  hashListeners.add(l);
  window.addEventListener("popstate", l);
  return () => {
    hashListeners.delete(l);
    window.removeEventListener("popstate", l);
  };
}

const urlFor = (hash: string) => window.location.pathname + window.location.search + hash;

function pushView(v: View) {
  const from = window.location.hash;
  const to = toHash(v);
  if (from === to) return;
  window.history.pushState({ mcFrom: from }, "", urlFor(to));
  hashListeners.forEach((l) => l());
}

/** The on-page Back: step back through history when that's where it leads, so the two agree. */
function backTo(v: View) {
  const state = window.history.state as { mcFrom?: unknown } | null;
  if (state?.mcFrom === toHash(v)) window.history.back();
  else pushView(v);
}

type LinkState = { v?: Verdict; seen: boolean; hard: boolean; hang: boolean };

function Chain({
  links,
  current,
  onPick,
}: {
  links: LinkState[];
  current: number;
  onPick: (n: number) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const chainObserver = new ResizeObserver((entries) => {
      setW(Math.round(entries[0].contentRect.width));
    });
    chainObserver.observe(el);
    return () => chainObserver.disconnect();
  }, []);

  const per = w > 0 && w < 600 ? Math.ceil(N / 2) : N;
  const rows = Math.ceil(N / per);
  const lw = w > 0 ? w / (per * 0.72 + 0.28) : 0;
  const lh = lw * 0.5;
  const sw = Math.max(3, lh * 0.19);
  const pitch = lw * 0.72;
  const gy = 20;
  const height = w > 0 ? rows * lh + (rows - 1) * gy + 16 : undefined;

  const pick = (n: number) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onPick(n);
    }
  };

  const parts = links.map((st, i) => {
    const n = i + 1;
    const r = Math.floor(i / per);
    const c = i % per;
    const x = c * pitch;
    const y = r * (lh + gy);
    const rw = lw - sw;
    const rh = lh - sw;
    const perim = 2 * (rw - rh) + Math.PI * rh;
    const cls = st.v ? `s-${st.v}` : st.seen ? "s-seen" : "s-none";
    const k = n === current ? sw * 1.3 : sw;
    const rect = (kind: "halo" | "lk") => (
      <rect
        className={kind === "halo" ? "mc-halo" : `mc-lk ${cls}`}
        x={x + sw / 2}
        y={y + sw / 2}
        width={rw}
        height={rh}
        rx={rh / 2}
        strokeWidth={kind === "halo" ? k + 4 : k}
        strokeDasharray={kind === "lk" && st.v === "b" ? `${perim * 0.4} ${perim * 0.1}` : undefined}
      />
    );
    const status = st.v
      ? st.hard
        ? "reinforced"
        : VERDICT_LABEL[st.v]
      : st.seen
        ? "started"
        : "not started";
    return {
      n,
      x,
      y,
      c,
      pair: (
        <>
          {rect("halo")}
          {rect("lk")}
        </>
      ),
      st,
      label: `Step ${n}, ${STEPS[i].t}: ${status}${st.hang ? ", hanging from a broken link" : ""}`,
    };
  });

  return (
    <div className="mc-chain" ref={box} style={{ height }}>
      {w > 0 ? (
        <svg width={w} height={height} role="group" aria-label="Your chain, one link per step">
          <defs>
            {parts.map((pt) =>
              pt.c < per - 1 && pt.n < N ? (
                <clipPath key={pt.n} id={`${uid}j${pt.n}`}>
                  <rect
                    x={(pt.c + 1) * pitch - sw}
                    y={pt.y - sw}
                    width={lw - pitch + 2 * sw}
                    height={lh / 2 + sw}
                  />
                </clipPath>
              ) : null,
            )}
          </defs>
          {parts.map((pt) => (
            <g
              key={pt.n}
              className={`mc-link${pt.st.hang ? " hang" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={pt.label}
              onClick={() => onPick(pt.n)}
              onKeyDown={pick(pt.n)}
            >
              {pt.pair}
            </g>
          ))}
          {parts.map((pt) =>
            pt.c < per - 1 && pt.n < N ? (
              <g
                key={`o${pt.n}`}
                className={`mc-over${pt.st.hang ? " hang" : ""}`}
                clipPath={`url(#${uid}j${pt.n})`}
              >
                {pt.pair}
              </g>
            ) : null,
          )}
          {parts.map((pt) =>
            pt.st.hard ? (
              <rect
                key={`w${pt.n}`}
                className="mc-weld"
                x={pt.x + lw / 2 - sw * 0.6}
                y={pt.y - sw * 0.35}
                width={sw * 1.2}
                height={sw * 1.9}
                rx={sw * 0.3}
              />
            ) : null,
          )}
          {current >= 1 && current <= N
            ? (() => {
                const pt = parts[current - 1];
                return (
                  <path
                    className="mc-mark"
                    d={`M${pt.x + lw / 2 - 6} ${pt.y + lh + 13}l6-8 6 8z`}
                  />
                );
              })()
            : null}
        </svg>
      ) : null}
    </div>
  );
}

function Listen({
  speech,
  text,
}: {
  speech: ReturnType<typeof useSpeech>;
  text: string;
}) {
  if (!speech.supported) return null;
  return (
    <button
      type="button"
      className="mc-listen"
      onClick={() => (speech.speaking ? speech.stop() : speech.speak(text))}
      aria-pressed={speech.speaking}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        {speech.speaking ? (
          <rect x="5" y="5" width="10" height="10" rx="1.5" fill="currentColor" />
        ) : (
          <path
            d="M3 8v4h3l4 3.5v-11L6 8H3zm10.5 2a3.5 3.5 0 0 0-1.9-3.1v6.2a3.5 3.5 0 0 0 1.9-3.1zm-1.9-6.4v1.8a5.4 5.4 0 0 1 0 9.2v1.8a7.2 7.2 0 0 0 0-12.8z"
            fill="currentColor"
          />
        )}
      </svg>
      {speech.speaking ? "Stop" : "Listen"}
    </button>
  );
}

export default function Session() {
  const { p, sync, claim } = useStore();
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => "",
  );
  const view = useMemo(() => fromHash(hash), [hash]);
  const [skeptic, setSkeptic] = useState(false);
  const [copyText, setCopyText] = useState("");
  const [copied, setCopied] = useState(false);
  const [armed, setArmed] = useState(false);
  const speech = useSpeech();
  const head = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    void startSync();
  }, []);

  const viewKey =
    view.k === "step" ? `s${view.n}${view.ph}${view.ri ?? ""}` : view.k === "part" ? `p${view.p}` : view.k;

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    window.scrollTo(0, 0);
    head.current?.focus({ preventScroll: true });
  }, [viewKey]);

  const { stop: stopSpeech } = speech;
  const clearCard = useCallback(() => {
    stopSpeech();
    setSkeptic(false);
    setArmed(false);
    setCopied(false);
    setCopyText("");
  }, [stopSpeech]);

  useEffect(() => {
    window.addEventListener("popstate", clearCard);
    return () => window.removeEventListener("popstate", clearCard);
  }, [clearCard]);

  const go = (v: View) => {
    clearCard();
    pushView(v);
  };

  const goBack = (v: View) => {
    clearCard();
    backTo(v);
  };

  const openStep = (n: number) => go({ k: "step", n, ph: p.v[n] ? "judge" : "ask" });

  const advance = (n: number) => {
    const pi = STEPS[n - 1].p;
    if (n === N || STEPS[n].p !== pi) go({ k: "part", p: pi });
    else go({ k: "step", n: n + 1, ph: "ask" });
  };

  const answer = (n: number, k: number) => commit((q) => ({ ...q, a: { ...q.a, [n]: k } }));

  const setVerdict = (n: number, x: Verdict) =>
    commit((q) => ({
      ...q,
      v: { ...q.v, [n]: x },
      doubt: x === "h" ? q.doubt : { ...q.doubt, [n]: true },
    }));

  const judge = (n: number, x: Verdict) => {
    setVerdict(n, x);
    if (x === "h") advance(n);
    else go({ k: "step", n, ph: "dig" });
  };

  const settle = (n: number, x: Verdict) => {
    setVerdict(n, x);
    advance(n);
  };

  const explore = (n: number, ri: number) => {
    commit((q) => {
      const had = q.r[n] || [];
      return had.includes(ri) ? q : { ...q, r: { ...q.r, [n]: [...had, ri] } };
    });
    go({ k: "step", n, ph: "deep", ri });
  };

  const back = () => {
    if (view.k !== "step") return goBack({ k: "home" });
    const { n, ph } = view;
    if (ph === "ask") return n > 1 ? goBack({ k: "step", n: n - 1, ph: "judge" }) : goBack({ k: "home" });
    if (ph === "learn") return goBack({ k: "step", n, ph: "ask" });
    if (ph === "judge") return goBack({ k: "step", n, ph: "learn" });
    if (ph === "dig") return goBack({ k: "step", n, ph: "judge" });
    return goBack({ k: "step", n, ph: "dig" });
  };

  const links: LinkState[] = STEPS.map((_, i) => {
    const n = i + 1;
    return {
      v: p.v[n],
      seen: p.a[n] != null,
      hard: reinforced(p, n),
      hang: hangingFrom(p, n).length > 0 && p.v[n] !== "b",
    };
  });

  const current = view.k === "step" ? view.n : 0;
  const started = Object.keys(p.a).length + Object.keys(p.v).length > 0;
  const next = firstOpen(p);

  /** Until we know who is reading, show nobody's answers and save nothing. */
  const blocked =
    sync.mode === "checking" || sync.mode === "switched" || sync.mode === "offline" || (sync.mode === "expired" && !sync.email);

  const syncLabel = {
    checking: "Checking sign-in",
    expired: "Sign-in expired",
    switched: "Signed in as someone else",
    offline: "Can't load progress",
    local: "Saved on this device",
    cloud: sync.status === "saving" ? "Saving" : sync.status === "error" ? "Saved on this device" : "Saved",
  }[sync.mode];

  const copyAnswers = async () => {
    const out = ["Mere Christianity, step by step: my answers", ""];
    STEPS.forEach((s, i) => {
      const n = i + 1;
      out.push(`${n}. ${s.t}`);
      if (p.a[n] != null) out.push(`   My answer: ${s.o[p.a[n]][0]}`);
      out.push(`   The link: ${s.c}`);
      const v = p.v[n];
      out.push(`   Verdict: ${v ? (reinforced(p, n) ? "Holds (after digging in)" : VERDICT_LABEL[v]) : "Not marked"}`);
      const rs = p.r[n] || [];
      if (rs.length) out.push(`   Sticking points I explored: ${rs.map((ri) => s.d[ri]?.k).filter(Boolean).join("; ")}`);
      if (p.note[n]) out.push(`   My note: ${p.note[n]}`);
      out.push("");
    });
    const text = out.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopyText(text);
    }
  };

  const reset = () => {
    if (!armed) {
      setArmed(true);
      return;
    }
    commit(() => ({ ...EMPTY }));
    go({ k: "home" });
  };

  /* ----- Rendering helpers ----- */

  const meta = (n: number) => (
    <p className="mc-meta">
      <span>
        Part {PARTS[STEPS[n - 1].p].n}: {PARTS[STEPS[n - 1].p].t}
      </span>
      <span>
        Step {n} of {N}
      </span>
    </p>
  );

  const verdictButtons = (n: number, onPick: (x: Verdict) => void, labels: Record<Verdict, string>) => (
    <div className="mc-verd" role="group" aria-label="Your verdict on this link">
      {(["h", "u", "b"] as Verdict[]).map((x) => (
        <button
          key={x}
          type="button"
          className={`mc-vb v-${x}`}
          aria-pressed={p.v[n] === x}
          onClick={() => onPick(x)}
        >
          {labels[x]}
        </button>
      ))}
    </div>
  );

  const hangNote = (n: number) => {
    const from = hangingFrom(p, n);
    if (!from.length || p.v[n] === "b") return null;
    return (
      <p className="mc-hangnote">
        This link leans on step{from.length > 1 ? "s" : ""} {list(from)}, which broke for you. You can still
        weigh it on its own terms.
      </p>
    );
  };

  let body: ReactNode = null;

  if (blocked && sync.mode !== "checking") {
    body = (
      <>
        <h2 ref={head} tabIndex={-1}>
          {sync.mode === "offline" ? "Your progress didn't load" : "Sign in to keep going"}
        </h2>
        <p className="mc-lead">
          {sync.mode === "offline"
            ? "This is usually a connection problem. Your saved answers are safe."
            : sync.mode === "switched"
              ? "Someone else signed in on this browser. Reload to see the answers that go with that sign-in."
              : "Your sign-in has expired. Reload the page to sign in and pick up where you left off."}
        </p>
        <div className="mc-actions">
          <button type="button" className="mc-btn" onClick={() => window.location.reload()}>
            {sync.mode === "offline" ? "Try again" : "Reload"}
          </button>
        </div>
      </>
    );
  } else if (blocked && view.k !== "home") {
    body = (
      <p className="mc-lead" role="status">
        Loading your progress
      </p>
    );
  } else if (view.k === "home") {
    body = (
      <>
        <h2 ref={head} tabIndex={-1}>
          One link at a time
        </h2>
        <p className="mc-lead">
          C. S. Lewis made a case for Christianity as a chain of reasoning: from the arguments everyone has, to a moral
          law, to a mind behind the universe, to Jesus. This walks through it in {N} short steps. You don&apos;t need to
          have read the book.
        </p>
        <ul className="mc-how">
          <li>Answer a quick question.</li>
          <li>See Lewis&apos;s point in a few sentences.</li>
          <li>Decide whether that link holds. If it breaks, dig into why.</li>
        </ul>
        {claim ? (
          <div className="mc-try">
            <p>
              This browser has answers saved from before you signed in, with {Object.keys(claim.v).length} of {N} links
              marked. Are they yours?
            </p>
            <div className="mc-actions">
              <button type="button" className="mc-btn" onClick={claimProgress}>
                Yes, use them
              </button>
              <button type="button" className="mc-btn alt" onClick={dismissClaim}>
                No, start fresh
              </button>
            </div>
          </div>
        ) : null}
        <div className="mc-actions">
          <button
            type="button"
            className="mc-btn"
            disabled={blocked}
            onClick={() => (started && !next ? go({ k: "chain" }) : openStep(next || 1))}
          >
            {!started ? "Start" : next ? `Continue at step ${next}` : "See your chain"}
          </button>
          {started && next ? (
            <button type="button" className="mc-btn alt" onClick={() => go({ k: "chain" })}>
              See your chain so far
            </button>
          ) : null}
        </div>
        <ul className="mc-parts">
          {PARTS.map((pt, pi) => {
            const ns = partSteps(pi);
            const marked = ns.filter((n) => p.v[n]).length;
            return (
              <li key={pt.n}>
                <button type="button" onClick={() => openStep(ns.find((n) => !p.v[n]) ?? ns[0])}>
                  <span className="mc-small">
                    Part {pt.n}, steps {ns[0]} to {ns[ns.length - 1]}
                  </span>
                  <b>{pt.t}</b>
                  <span className="mc-bar" aria-hidden="true">
                    <i style={{ width: `${(marked / ns.length) * 100}%` }} />
                  </span>
                  <span className="mc-small">
                    {marked} of {ns.length} links marked
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mc-note">
          Each part takes about five minutes. Stop whenever you like; your place is saved.
          {sync.mode === "cloud"
            ? ` You're signed in${sync.email ? ` as ${sync.email}` : ""}, so your progress follows you to any device, and it's only shown to you.`
            : sync.mode === "expired"
              ? " Your sign-in has expired; reload the page to sign in again."
              : " Your progress is saved in this browser."}
        </p>
        <p className="mc-note">
          Everything here is paraphrased from Lewis&apos;s Mere Christianity, with the strongest objections included.
          {sync.mode === "cloud" ? (
            <>
              {" "}
              <a href="/cdn-cgi/access/logout" onClick={forgetOnSignOut}>
                Sign out
              </a>
            </>
          ) : null}
        </p>
      </>
    );
  } else if (view.k === "step") {
    const { n, ph } = view;
    const s = STEPS[n - 1];
    const a = p.a[n];

    if (ph === "ask") {
      body = (
        <>
          {meta(n)}
          <h2 ref={head} tabIndex={-1}>
            {s.t}
          </h2>
          <Listen speech={speech} text={`${s.q} ${s.o.map((o) => o[0]).join(". ")}.`} />
          <p className="mc-q">{s.q}</p>
          <div className="mc-opts" role="group" aria-label="Your answer">
            {s.o.map((o, k) => (
              <button
                key={k}
                type="button"
                className="mc-opt"
                aria-pressed={a === k}
                onClick={() => answer(n, k)}
              >
                {o[0]}
              </button>
            ))}
          </div>
          {a != null ? (
            <>
              <p className="mc-reply" aria-live="polite">
                {s.o[a][1]}
              </p>
              <div className="mc-actions">
                <button type="button" className="mc-btn" onClick={() => go({ k: "step", n, ph: "learn" })}>
                  See Lewis&apos;s point
                </button>
              </div>
            </>
          ) : null}
        </>
      );
    } else if (ph === "learn") {
      body = (
        <>
          {meta(n)}
          <h2 ref={head} tabIndex={-1}>
            Lewis&apos;s point
          </h2>
          <Listen speech={speech} text={`${s.s} ${s.pic}`} />
          <p className="mc-sum">{s.s}</p>
          <figure className="mc-pic">
            <figcaption>The picture</figcaption>
            <p>{s.pic}</p>
          </figure>
          <details className="mc-more">
            <summary>Read Lewis&apos;s fuller reasoning</summary>
            {s.l.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </details>
          <div className="mc-actions">
            <button type="button" className="mc-btn" onClick={() => go({ k: "step", n, ph: "judge" })}>
              Weigh this link
            </button>
          </div>
        </>
      );
    } else if (ph === "judge") {
      body = (
        <>
          {meta(n)}
          <h2 ref={head} tabIndex={-1}>
            Does this link hold?
          </h2>
          <p className="mc-claim">{s.c}</p>
          {hangNote(n)}
          <button
            type="button"
            className="mc-reveal"
            aria-expanded={skeptic}
            onClick={() => setSkeptic((x) => !x)}
          >
            {skeptic ? "Hide the skeptic's view" : "What would a skeptic say?"}
          </button>
          {skeptic ? (
            <div className="mc-skeptic">
              <p>
                <span className="mc-label">The objection</span>
                {s.ob}
              </p>
              <p>
                <span className="mc-label">The response</span>
                {s.re}
              </p>
            </div>
          ) : null}
          {verdictButtons(n, (x) => judge(n, x), VERDICT_LABEL)}
          {p.v[n] && p.v[n] !== "h" ? (
            <div className="mc-actions">
              <button type="button" className="mc-btn alt" onClick={() => go({ k: "step", n, ph: "dig" })}>
                Dig into it
              </button>
              <button type="button" className="mc-btn alt" onClick={() => advance(n)}>
                Move on
              </button>
            </div>
          ) : null}
        </>
      );
    } else if (ph === "dig") {
      const down = DOWN[n];
      const tried = p.r[n] || [];
      body = (
        <>
          {meta(n)}
          <h2 ref={head} tabIndex={-1}>
            What&apos;s the sticking point?
          </h2>
          <p className="mc-sum">
            {down.length
              ? `This link matters: ${down.length} later ${down.length === 1 ? "step leans" : "steps lean"} on it. Pick the objection closest to yours and we'll go deeper.`
              : "Pick the objection closest to yours and we'll go deeper."}
          </p>
          <div className="mc-opts" role="group" aria-label="Sticking points">
            {s.d.map((d, ri) => (
              <button key={ri} type="button" className="mc-opt" onClick={() => explore(n, ri)}>
                {d.k}
                {tried.includes(ri) ? <span className="mc-tag">explored</span> : null}
              </button>
            ))}
            <button type="button" className="mc-opt other" onClick={() => go({ k: "step", n, ph: "own" })}>
              Something else
              {p.note[n] ? <span className="mc-tag">noted</span> : null}
            </button>
          </div>
          <div className="mc-actions">
            <button type="button" className="mc-link-btn" onClick={() => advance(n)}>
              Leave it for now and keep going
            </button>
          </div>
        </>
      );
    } else if (ph === "deep") {
      const d = s.d[view.ri ?? 0];
      body = (
        <>
          {meta(n)}
          <p className="mc-label">Your sticking point</p>
          <h2 ref={head} tabIndex={-1}>
            “{d.k}”
          </h2>
          <Listen speech={speech} text={`${d.a} Try this: ${d.t}`} />
          <p className="mc-sum">{d.a}</p>
          <div className="mc-try">
            <span className="mc-label">Try this</span>
            <p>{d.t}</p>
          </div>
          <p className="mc-critics">
            <span className="mc-label">What critics still say</span>
            {d.c}
          </p>
          <h3>Where does this leave the link?</h3>
          <p className="mc-claim small">{s.c}</p>
          {verdictButtons(n, (x) => settle(n, x), { h: "It holds now", u: "Still not sure", b: "Still breaks" })}
          <div className="mc-actions">
            <button type="button" className="mc-link-btn" onClick={() => go({ k: "step", n, ph: "dig" })}>
              Look at a different sticking point
            </button>
          </div>
        </>
      );
    } else {
      body = (
        <>
          {meta(n)}
          <h2 ref={head} tabIndex={-1}>
            Put it in your own words
          </h2>
          <p className="mc-sum">
            What doesn&apos;t hold for you? Writing it down often makes it clearer, and it&apos;s a good thing to talk
            through with someone you trust. It&apos;s saved privately with your progress.
          </p>
          <label className="mc-label" htmlFor={`note-${n}`}>
            Your objection
          </label>
          <textarea
            id={`note-${n}`}
            className="mc-text"
            value={p.note[n] || ""}
            maxLength={4000}
            rows={6}
            onChange={(e) => {
              const val = e.target.value;
              commit((q) => ({ ...q, note: { ...q.note, [n]: val } }));
            }}
          />
          <h3>Where does this leave the link?</h3>
          {verdictButtons(n, (x) => settle(n, x), { h: "It holds after all", u: "Still not sure", b: "Still breaks" })}
          <div className="mc-actions">
            <button type="button" className="mc-link-btn" onClick={() => go({ k: "step", n, ph: "dig" })}>
              Back to the sticking points
            </button>
          </div>
        </>
      );
    }
  } else if (view.k === "part") {
    const pi = view.p;
    const ns = partSteps(pi);
    const held = ns.filter((n) => p.v[n] === "h" && !reinforced(p, n)).length;
    const hard = ns.filter((n) => reinforced(p, n)).length;
    const open = ns.filter((n) => p.v[n] === "u").length;
    const broke = ns.filter((n) => p.v[n] === "b").length;
    const last = pi === PARTS.length - 1;
    const unmarked = ns.filter((n) => !p.v[n]).length;
    const total = STEPS.filter((_, i) => p.v[i + 1]).length;
    const unfinished = last && !!next;
    body = (
      <>
        <p className="mc-meta">
          <span>
            Part {PARTS[pi].n} of {PARTS[PARTS.length - 1].n}
          </span>
        </p>
        <h2 ref={head} tabIndex={-1}>
          {unfinished
            ? "That's the last step"
            : last
              ? "You've walked the whole chain"
              : unmarked
                ? `End of Part ${PARTS[pi].n}`
                : `Part ${PARTS[pi].n} done`}
        </h2>
        <p className="mc-claim">{PARTS[pi].done}</p>
        <ul className="mc-tally">
          <li>
            <b>{held}</b> held
          </li>
          {hard ? (
            <li>
              <b>{hard}</b> reinforced
            </li>
          ) : null}
          <li>
            <b>{open}</b> not sure
          </li>
          <li>
            <b>{broke}</b> broken
          </li>
        </ul>
        {unfinished ? (
          <p>
            Across the whole chain, you&apos;ve marked {total} of {N} links. The first one still open is step {next}.
          </p>
        ) : unmarked ? (
          <p>
            {unmarked} {unmarked === 1 ? "link" : "links"} in this part {unmarked === 1 ? "is" : "are"} still unmarked.
          </p>
        ) : null}
        <div className="mc-actions">
          {unfinished ? (
            <>
              <button type="button" className="mc-btn" onClick={() => openStep(next)}>
                Go to step {next}
              </button>
              <button type="button" className="mc-btn alt" onClick={() => go({ k: "chain" })}>
                See your chain so far
              </button>
            </>
          ) : last ? (
            <button type="button" className="mc-btn" onClick={() => go({ k: "chain" })}>
              See your whole chain
            </button>
          ) : (
            <>
              <button
                type="button"
                className="mc-btn"
                onClick={() => go({ k: "step", n: partSteps(pi + 1)[0], ph: "ask" })}
              >
                Keep going: Part {PARTS[pi + 1].n}
              </button>
              <button type="button" className="mc-btn alt" onClick={() => go({ k: "home" })}>
                Take a break
              </button>
            </>
          )}
        </div>
        {!last ? (
          <p className="mc-note">
            Next up: {PARTS[pi + 1].t.toLowerCase()}. Your place is saved if you stop here.
          </p>
        ) : null}
      </>
    );
  } else {
    const broken = brokenSteps(p);
    const unsure = STEPS.map((_, i) => i + 1).filter((n) => p.v[n] === "u");
    const hardened = STEPS.map((_, i) => i + 1).filter((n) => reinforced(p, n));
    const hanging = STEPS.map((_, i) => i + 1).filter((n) => links[n - 1].hang);
    const marked = Object.keys(p.v).length;
    let msg: string;
    if (broken.length) {
      const b = broken[0];
      msg = `Your chain breaks first at step ${b}, ${STEPS[b - 1].t.toLowerCase()}.${
        hanging.length ? ` ${hanging.length} later ${hanging.length === 1 ? "link hangs" : "links hang"} from a broken one.` : ""
      } That's the place to dig in.`;
    } else if (unsure.length) {
      msg = `Nothing has broken. ${unsure.length === 1 ? "One link is" : `${unsure.length} links are`} still open, at step${unsure.length > 1 ? "s" : ""} ${list(unsure)}.`;
    } else if (marked === N) {
      msg = "Every link holds for you.";
    } else {
      msg = `You've marked ${marked} of ${N} links so far.`;
    }
    if (hardened.length)
      msg += ` You reinforced ${hardened.length === 1 ? "one link" : `${hardened.length} links`} by digging in.`;

    body = (
      <>
        <h2 ref={head} tabIndex={-1}>
          Your chain
        </h2>
        <p className="mc-lead">{msg}</p>
        {broken.length || unsure.length ? (
          <div className="mc-fix">
            {[...broken, ...unsure].map((n) => (
              <div key={n} className={`mc-fixrow v-${p.v[n]}`}>
                <div>
                  <span className="mc-small">
                    Step {n}, {p.v[n] === "b" ? "broken" : "not sure"}
                  </span>
                  <b>{STEPS[n - 1].t}</b>
                  {p.v[n] === "b" && DOWN[n].length ? (
                    <span className="mc-small">
                      {DOWN[n].length} later {DOWN[n].length === 1 ? "step leans" : "steps lean"} on this link
                    </span>
                  ) : null}
                </div>
                <button type="button" className="mc-btn" onClick={() => go({ k: "step", n, ph: "dig" })}>
                  Dig in
                </button>
              </div>
            ))}
          </div>
        ) : null}
        <ol className="mc-rows">
          {STEPS.map((s, i) => {
            const n = i + 1;
            const v = p.v[n];
            const st = links[i];
            const tag = st.hard
              ? ["hard", "Reinforced"]
              : v
                ? [v, VERDICT_LABEL[v]]
                : st.hang
                  ? ["hang", "Hanging"]
                  : ["none", "Not marked"];
            return (
              <li key={n}>
                <button type="button" className="mc-row" onClick={() => openStep(n)}>
                  <span className="mc-num">{n}</span>
                  <span>
                    <b>{s.t}</b>
                    <span className="mc-rc">{s.c}</span>
                  </span>
                  <span className={`mc-vd ${tag[0]}`}>
                    {tag[1]}
                    {v && st.hang && !st.hard ? ", hanging" : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <details className="mc-more">
          <summary>Going further</summary>
          <h3>Lewis&apos;s case in six sentences</h3>
          <ol>
            {SUMMARY.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          <h3>Where the case is most debated</h3>
          <dl>
            {DEBATES.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
          <h3>Books on both sides</h3>
          <div className="mc-reads">
            {READING.map((g) => (
              <div key={g.label}>
                <span className="mc-label">{g.label}</span>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
        <div className="mc-actions">
          <button type="button" className="mc-btn alt" onClick={copyAnswers}>
            {copied ? "Copied" : "Copy my answers"}
          </button>
          <button type="button" className="mc-btn alt" onClick={reset}>
            {armed ? "Tap again to clear everything" : "Start over"}
          </button>
        </div>
        {copyText ? (
          <>
            <label className="mc-label" htmlFor="mc-copy">
              Select all and copy
            </label>
            <textarea id="mc-copy" className="mc-text" readOnly value={copyText} rows={10} />
          </>
        ) : null}
      </>
    );
  }

  return (
    <div className="mc">
      <header className="mc-band">
        <div className="mc-wrap">
          <div className="mc-top">
            <h1>
              <button type="button" className="mc-home" onClick={() => go({ k: "home" })}>
                Mere Christianity, step by step
              </button>
            </h1>
            <span className={`mc-sync ${sync.mode}`} role="status">
              {syncLabel}
            </span>
          </div>
          <Chain links={links} current={current} onPick={openStep} />
        </div>
      </header>
      <main className="mc-main">
        <div className="mc-card" key={viewKey}>
          {body}
        </div>
        {view.k === "step" ? (
          <nav className="mc-nav" aria-label="Step navigation">
            <button type="button" className="mc-link-btn" onClick={back}>
              Back
            </button>
            <button type="button" className="mc-link-btn" onClick={() => go({ k: "chain" })}>
              Your chain
            </button>
          </nav>
        ) : view.k !== "home" ? (
          <nav className="mc-nav" aria-label="Session navigation">
            <button type="button" className="mc-link-btn" onClick={() => go({ k: "home" })}>
              Home
            </button>
          </nav>
        ) : null}
      </main>
    </div>
  );
}
