import type { Metadata } from "next";
import Session from "./Session";
import "./session.css";

export const metadata: Metadata = {
  title: "Mere Christianity, step by step",
  description: "A guided working session through C. S. Lewis's case for Christianity, one link at a time.",
  robots: { index: false, follow: false },
};

export default function MereChristianityPage() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font -- fonts for this page only; loaded at runtime so the static build needs no network */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap"
        precedence="default"
      />
      <Session />
    </>
  );
}
