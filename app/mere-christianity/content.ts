// Content for the Mere Christianity working session.
// Everything is paraphrased from C. S. Lewis; nothing is quoted at length.

export type Verdict = "h" | "u" | "b";

export interface Dig {
  /** The sticking point, in the reader's own voice */
  k: string;
  /** A deeper answer, from Lewis and those who defend him */
  a: string;
  /** A thought experiment to push on the objection */
  t: string;
  /** What critics still say, so the deep dive stays honest */
  c: string;
}

export interface Step {
  /** Part index into PARTS */
  p: number;
  t: string;
  q: string;
  /** [answer, reply to that answer] */
  o: [string, string][];
  /** Plain-language summary of Lewis's point */
  s: string;
  /** Lewis's fuller reasoning */
  l: string[];
  pic: string;
  ob: string;
  re: string;
  /** The claim this link of the chain asserts */
  c: string;
  /** Earlier steps this one leans on directly */
  dep: number[];
  /** Sticking points for when the link breaks */
  d: Dig[];
}

export const VERDICT_LABEL: Record<Verdict, string> = {
  h: "It holds",
  u: "Not sure yet",
  b: "It breaks",
};

export const PARTS: { n: string; t: string; done: string }[] = [
  {
    n: "I",
    t: "The clue in our own behavior",
    done: "People everywhere share a real standard of right and wrong, and nobody keeps it.",
  },
  {
    n: "II",
    t: "What stands behind the law",
    done: "Something like a good mind stands behind that standard, and we're on the wrong side of it.",
  },
  {
    n: "III",
    t: "Which picture of God fits",
    done: "A good Creator whose world has gone wrong fits the facts better than atheism, pantheism or two equal powers.",
  },
  {
    n: "IV",
    t: "The claim at the center",
    done: "Jesus claimed to be that Creator come to the rescue, and his death opens a way back.",
  },
  {
    n: "V",
    t: "How the life works",
    done: "From the inside, the Christian life means humility, love as a choice, a longing for more, and faith that holds.",
  },
  {
    n: "VI",
    t: "Where it all leads",
    done: "That's the whole chain. God's aim isn't nicer people but new ones.",
  },
];

export const STEPS: Step[] = [
  {
    p: 0,
    t: "The quarrel",
    q: "Two people are arguing. One says, “That's my seat, I was here first.” The other says, “Come on, you promised you'd save it for me.” What are they both actually doing?",
    o: [
      ["Stating their personal preferences", "Notice that neither says “I'd prefer it.” Each claims the other is in the wrong, and a preference can't make anyone wrong."],
      ["Appealing to a rule they expect the other to accept", "That's Lewis's starting observation. Neither invents a new rule mid-argument; each points to one they both already know."],
      ["Just trying to win", "Maybe, but look at how they try to win: not by shoving, but by arguing that the other broke a rule. That only works if the rule is shared."],
    ],
    s: "Every argument you've ever had assumed something: that there's a fair way to act, and the other person knows it too. Nobody says “you broke my preference.” They say “that's not fair.” Lewis thinks that shared sense of fair play is the first clue.",
    l: [
      "Lewis starts with something everyone does: quarrel. A quarrel isn't just two people wanting different things. Each is trying to show the other is in the wrong, and that only makes sense if both already accept some standard of right and wrong. Otherwise they would simply fight, the way animals do.",
      "He calls this standard the Law of Human Nature, the older name for what people meant by natural law. It's so deeply built in that even someone who says morality is made up will appeal to it the moment a promise to him is broken.",
    ],
    pic: "You can't accuse a player of a foul unless both teams know the rules. Calling a foul is evidence that there's a rulebook.",
    ob: "Cultures have wildly different morals. Isn't a shared standard an illusion?",
    re: "Lewis's answer is that the differences are real but never total. Cultures disagree about whom you owe loyalty to, but none admires someone for running away in battle or for betraying the people who were kind to them. Selfishness has never been praised as such.",
    c: "When people quarrel, they appeal to a standard of fair play they expect the other person already knows.",
    dep: [],
    d: [
      {
        k: "Morals are different everywhere",
        a: "Look closer at the differences. Cultures disagree about details: how many spouses, who counts as family, what you owe strangers. But the core is strikingly similar. Courage is admired and cowardice despised. Betraying someone who trusted you is shameful everywhere. In The Abolition of Man, Lewis collected examples from Babylonian, Egyptian, Chinese, Norse, Hebrew and Greek sources to show the overlap. Disagreeing about how to apply a rule isn't the same as having no rule.",
        t: "Try to name one culture that praised betraying a friend precisely because the friend had been kind to you.",
        c: "Anthropologists still debate how deep the overlap goes, and practices like infanticide show how far the applications can drift.",
      },
      {
        k: "People just argue to get what they want",
        a: "Often true, and Lewis wouldn't deny it. But notice the method. If arguing were only about getting your way, appeals to fairness wouldn't work on anyone. They work because the other person feels their pull too. Even a manipulator who fakes an appeal to fairness is counting on fairness being real to the listener. Counterfeit money only works because real money exists.",
        t: "Next time someone cuts in front of you in line, notice whether you think “I don't like that” or “that's wrong.”",
        c: "A skeptic can reply that shared feelings, rather than shared truths, are enough to make the tactic work.",
      },
      {
        k: "Fairness is just something humans agreed on",
        a: "Some rules are agreements, like which side of the road to drive on. But we don't treat fairness that way. If a whole society agreed that cheating the poor was fine, we wouldn't say cheating became fair there; we'd say that society was wrong. That's the giveaway. You can only call an entire society wrong if the standard sits above what any society agrees to. The next step digs into this.",
        t: "Was slavery wrong in 1750, or only once enough people agreed it was?",
        c: "Some philosophers explain moral progress as widening agreement and empathy, without any standard above us.",
      },
    ],
  },
  {
    p: 0,
    t: "Not just instinct, not just habit",
    q: "You hear someone screaming for help. You feel an urge to help, and a stronger urge to stay safe. Then something tells you that you ought to help. Is that “something” just a third instinct?",
    o: [
      ["Yes, it's just another instinct", "Then it's odd that it so often sides with the weaker impulse. An instinct that tells you which instinct to follow is doing a different job."],
      ["No, it's judging between the instincts", "That's Lewis's point. The voice that weighs the urges isn't one of the urges."],
      ["It's what society taught me", "Part of it is learned, the way multiplication is learned. Learned things can still be true. The rest of this step takes that on."],
    ],
    s: "You can feel two urges at once, like helping someone and staying safe, and then something tells you which one you ought to follow. Lewis says that can't just be another urge. And since we say some moral codes are better than others, there must be a real standard we're comparing them to.",
    l: [
      "Lewis takes on the two most common explanations. First, herd instinct: we evolved urges to help each other. True, he says, but the moral law isn't one of those urges. It's the thing that decides between them, and it often tells us to strengthen the weaker one. No single impulse is always right; even a mother's love or love of country can go badly wrong.",
      "Second, social convention: we were simply taught it. Some things we're taught really are convention. But we judge some moral codes to be better than others: we think the reformers who stood against persecution were right, and that Nazi morality was worse than ours. The moment you say one code is better, you're measuring both against a real standard that is neither of them. Your idea of a city can only be more accurate than mine if there's a real city to be accurate about.",
    ],
    pic: "Your instincts are like the keys on a piano. The moral law is more like the sheet music: it isn't one of the keys, it tells you which ones to play, and when.",
    ob: "Evolutionary psychology argues that fairness and cooperation evolved because they helped groups survive. That explains the feeling of “ought” without anything real behind it.",
    re: "Lewis wrote before modern evolutionary ethics. His defenders reply that explaining how we came to hold a belief doesn't show whether it's true. And if our moral sense was built only for survival, it's hard to keep saying cruelty is truly wrong rather than merely bad for the group.",
    c: "The moral law isn't simply an instinct or a social habit: it judges between our instincts, and some moral codes really are better than others.",
    dep: [1],
    d: [
      {
        k: "Evolution explains our morals",
        a: "Evolution can explain why we have moral feelings: groups that cooperated survived. Lewis's question is different. Are those feelings tracking something true? Evolution also explains why we have eyes, and we still think eyes show us a real world. If evolution explains morality away, then the conviction that cruelty to children is wrong is just a useful feeling with nothing behind it. Most people, facing that squarely, can't believe it.",
        t: "If cruelty had helped some group survive better, would cruelty have become right?",
        c: "Philosophers like Sharon Street argue that evolution makes it unlikely our moral beliefs track independent truths, which is a real challenge for this step.",
      },
      {
        k: "Society taught me right and wrong",
        a: "It did, the way a teacher taught you math. But being taught something doesn't make it made up. The test is whether one society's morals can be better than another's. We all think so: abolitionists were right and slaveholders wrong. If morality were only what your society teaches, the abolitionists would simply have been out of step. Calling them right means measuring both against something neither side invented.",
        t: "Can you say a society's morality got better over time without some standard of better?",
        c: "Relativists accept the cost and say “better” just means “closer to our own values,” though few hold that view consistently.",
      },
      {
        k: "It's just my conscience, a feeling",
        a: "Conscience comes with feelings, but watch how it behaves. Feelings usually push you toward what you want. Conscience often pushes against what you want, and sides with the weaker impulse. It acts more like a referee than a player. Your instincts are the piano keys; the moral law is the sheet music. A feeling can't tell you which feelings to obey.",
        t: "Think of a time you did the right thing while every feeling you had wanted the opposite. What was doing the deciding?",
        c: "Psychologists describe this as competing motives, with no separate referee needed, so the image is suggestive rather than decisive.",
      },
    ],
  },
  {
    p: 0,
    t: "We don't keep it",
    q: "Think of the standard you hold other people to: honesty, fairness, patience, keeping promises. Did you keep it fully yourself this past week?",
    o: [
      ["Yes, fully", "Lewis would gently ask you to look again, and to notice how quickly the excuses arrive when you do."],
      ["Mostly", "That's most people's honest answer. “Mostly” means there's a standard you didn't quite meet."],
      ["Not really", "That's Lewis's point exactly. It isn't a judgment on you in particular; it's the human condition."],
    ],
    s: "Here's the uncomfortable part: none of us lives up to the standard we hold everyone else to. And when we fall short, we make excuses. You only make excuses for breaking a rule you actually believe in.",
    l: [
      "Lewis's second observation is uncomfortable: none of us actually keeps the law we appeal to. And look at what we do when we fail. We pile up excuses: I was tired, they started it, money was tight. We wouldn't bother if we didn't believe in the standard. The excuses show how much we believe in it.",
      "He calls these two facts the foundation of all clear thinking about ourselves and the universe. People everywhere know there's a way they ought to behave, and they don't in fact behave that way.",
    ],
    pic: "Excuses are a tell. Nobody makes excuses for breaking a rule they think is fake.",
    ob: "Falling short of ideals is just what evolved animals with competing drives do. Why call it “breaking a law”?",
    re: "Lewis grants that we're animals with competing drives. His claim is narrower: we judge ourselves by a standard we don't meet, and we feel we should have met it. Whether “law” is the right word is what the next step tests.",
    c: "Nobody fully keeps the standard they expect others to keep.",
    dep: [1],
    d: [
      {
        k: "I'm a pretty good person",
        a: "You may well be, and Lewis isn't saying everyone is terrible. His claim is smaller: nobody fully keeps their own standard. Try a quick audit. The patience you expect from others, the honesty, the generosity: have you matched it every day this month? Being better than other people isn't the question. The question is whether you meet the bar you yourself set.",
        t: "For one day, notice every time you excuse yourself for something you'd criticize in someone else.",
        c: "Some would say falling short of an ideal is simply normal and shouldn't be framed as failure.",
      },
      {
        k: "Everyone falls short, so what?",
        a: "Exactly, and Lewis wants you to notice how strange that is. Everyone, everywhere, knows a standard and fails it. That isn't like failing to be seven feet tall: we feel we should have met this one, and we blame ourselves when we don't. A real obligation plus universal failure is the thing Lewis thinks needs explaining. It's the setup for everything that follows.",
        t: "Why do we feel guilty about failing a moral standard, but not about failing to grow taller?",
        c: "A naturalist can explain guilt as a social emotion that evolved to keep people cooperating.",
      },
      {
        k: "Excuses don't prove anything",
        a: "On their own, no. But they're revealing. When you excuse yourself, you aren't saying the rule doesn't exist; you're saying you had a good reason to break it this time. You're still standing inside the rule. People who truly think a rule is fake don't argue about whether they broke it. Our endless excuses show how firmly we believe in the standard we're dodging.",
        t: "Listen to the next excuse you make. Is it saying “there's no rule” or “I had a reason”?",
        c: "Excuses might show we believe in social expectations, not necessarily in an objective moral law.",
      },
    ],
  },
  {
    p: 0,
    t: "An “ought,” not an “is”",
    q: "The law of gravity describes what stones always do. Does the moral law describe what people always do?",
    o: [
      ["Yes, it describes how people behave", "If it did, we'd never break it, any more than a stone breaks gravity. We break this one constantly."],
      ["No, it tells us how we ought to behave", "Right, and Lewis thinks that's the most important thing about it."],
      ["It's really just what's good for society", "Then ask why you should care what's good for society. The only answer is “because I ought to be unselfish,” which is the very thing we're trying to explain."],
    ],
    s: "Gravity describes what stones do. The moral law doesn't describe what people do, because we break it all the time. It tells us what we ought to do. Lewis says that “ought” is a real thing pressing on us, and none of us invented it.",
    l: [
      "Laws of nature, as applied to stones or trees, may just be descriptions of what nature actually does. The moral law isn't like that. It doesn't describe what humans do, since we break it constantly; it describes what we ought to do. So with humans there's something over and above the facts of our behavior: a real law, which none of us made, but which we find pressing on us.",
      "It isn't just about convenience either. If one man trips me by accident and another tries to trip me and fails, the first one hurt me and the second didn't. Yet I'm only angry with the second. And decency can't simply be “what's useful to society,” because caring about society is already a moral choice.",
    ],
    pic: "Ask what the point of football is, and “to score goals” isn't an answer: trying to score goals is the game itself. Ask why we should be unselfish, and you eventually hit the same bedrock.",
    ob: "Many secular philosophers, such as Derek Parfit and Erik Wielenberg, accept real, objective moral truths without believing in God. So a real “ought” doesn't automatically point to anyone behind it.",
    re: "This is a fair gap. Lewis's next step tries to close it by asking what kind of thing best explains a law that commands us and makes us feel guilty. It's a common exit point for skeptics, so test it carefully.",
    c: "The moral law isn't a description of what people do; it's a real “ought” pressing on us that we didn't invent.",
    dep: [2, 3],
    d: [
      {
        k: "Morality is just what helps society",
        a: "Usefulness explains a lot of moral rules, and Lewis grants that. The trouble is the next question: why should I care what helps society, especially when it costs me? Every answer sounds like “because you ought to be unselfish.” That's the moral law again. You can't build the ought out of usefulness, because you need an ought to make usefulness matter in the first place.",
        t: "Imagine you could cheat, with no chance of being caught and a real benefit to you. Is there still a reason not to?",
        c: "Contractarian philosophers argue morality is a rational bargain between self-interested people, which grounds the ought in long-term self-interest.",
      },
      {
        k: "You can be moral without God",
        a: "Lewis would agree completely: atheists can be very good people and know right from wrong perfectly well. That isn't his claim. His claim is about what morality is, not who can practice it. The question is whether a real, binding ought fits better in a universe of matter alone, or in one with a mind behind it. Many atheist philosophers agree morality is objective; the debate is over what grounds it.",
        t: "Separate two questions: can I be good without believing in God, and could anything be truly good if there were no God?",
        c: "Secular moral realists like Erik Wielenberg argue moral truths can be basic facts that need no further grounding.",
      },
      {
        k: "“Ought” is just a feeling",
        a: "If ought were only a feeling, it would be fair to say “I don't feel it” and be done. But we don't treat it that way. If someone feels nothing about torturing an animal for fun, we don't say morality doesn't apply to them; we say something is wrong with them. We treat the ought as binding whether or not anyone feels it. That's how we treat facts, not moods.",
        t: "If a person felt no guilt at all about cruelty, would cruelty be fine for them?",
        c: "Expressivist philosophers argue moral talk expresses attitudes while still behaving like talk about facts, so the grammar doesn't settle it.",
      },
    ],
  },
  {
    p: 1,
    t: "Inside information",
    q: "Two views of the universe. Which one better explains a real moral law that commands you and makes you feel guilty when you break it?",
    o: [
      ["Matter happened to arrange itself into creatures like us", "Lewis would say that explains why we have feelings, but not why we're under a real obligation. Matter doesn't issue commands."],
      ["Something like a mind stands behind the universe and has purposes", "That's where Lewis lands at the end of Book One, while insisting this isn't yet Christianity."],
      ["Neither; moral truths are just brute facts", "That's the secular moral realist position, and a serious one. The deep dive takes it on directly."],
    ],
    s: "Science can tell us what happens, but not whether anything stands behind it. There's one place we have inside information: ourselves. And inside, we find a law we didn't make. Lewis thinks that's exactly how a mind behind the universe would show itself.",
    l: [
      "Science, Lewis says, works by observing what happens. Whether anything stands behind what happens isn't a scientific question. If there were a power outside the universe, it couldn't show up as one more fact inside it, any more than an architect could be one of the walls of the house he designed.",
      "But there's one thing in the universe we know from the inside: ourselves. And when we look inside, we find we're under a law we didn't make and can't quite shake off. That's how you'd expect a power behind the universe to show itself: not as an object, but as a command inside us.",
      "So his conclusion for Book One is modest. Something is directing the universe, and it appears in us as a law urging us to do right. It seems more like a mind than anything else we know, because the only other thing we know is matter, and it's hard to imagine matter giving instructions.",
    ],
    pic: "A postman leaves packets at every house. You can only open the ones addressed to you, and every one holds a letter. You'd reasonably assume the others are letters too. The one packet in the universe we can open is ourselves, and inside we find instructions.",
    ob: "Moral truths might be like mathematical truths: real, but needing no mind. Two plus two is four without anyone commanding it.",
    re: "Defenders answer that a math fact doesn't make you ashamed or tell you what to do with your Saturday. The moral law commands, accuses and cares about intentions. That fits a will better than a theorem.",
    c: "Behind the universe is something more like a mind than anything else we know, which shows itself to us as the moral law.",
    dep: [4],
    d: [
      {
        k: "Moral facts could just exist, no mind needed",
        a: "That's the strongest objection, and serious philosophers hold it. Lewis's reply turns on what the moral law is like. Math facts are true, but they don't command you, make you ashamed, or care what you intended. The moral law does all three. It acts like someone giving instructions, not like a fact sitting there. Commands usually come from someone, and the simplest explanation of a command is a commander.",
        t: "Does “two plus two is four” ever make you feel guilty? Why does “don't betray your friend” feel so different?",
        c: "Moral realists answer that reasons can be real and binding without a person behind them, and find that no stranger than a commander outside the universe.",
      },
      {
        k: "Maybe the brain just produces it",
        a: "The brain is involved in everything we think, including math and logic, and that doesn't make math a brain illusion. The question is whether the moral law is a byproduct of chemistry or a perception of something real. If it's only chemistry, then “cruelty is wrong” is no more true than a headache. Lewis thinks hardly anyone can live as if that were so, and that how we actually live counts as evidence.",
        t: "If a drug removed your sense that cruelty is wrong, would cruelty stop being wrong?",
        c: "Neuroscience shows moral judgment can be altered by brain injury, which skeptics take as evidence that it's purely biological.",
      },
      {
        k: "Why a mind and not just a force?",
        a: "Because of what we find. A force like gravity doesn't care how you behave. What we find inside us cares a great deal: it prefers honesty, fairness and unselfishness. Preferences, purposes and instructions are the marks of a mind. Lewis is careful here. He doesn't claim this proves the Christian God, only that whatever stands behind the universe is more like a mind than like anything else we know.",
        t: "List what the moral law seems to want from you. Does that list sound like a force or a person?",
        c: "Critics say this reads personal qualities into an impersonal experience.",
      },
    ],
  },
  {
    p: 1,
    t: "Cause to be uneasy",
    q: "If the power behind the moral law cares about fairness, honesty and unselfishness, and you've broken those standards, how should you feel about that power?",
    o: [
      ["Reassured; a good power is good news", "Partly. Lewis says goodness is our great hope and also our great danger, because we're on the wrong side of it."],
      ["Uneasy", "That's Lewis's own word for it. He thinks the unease is the honest response, and a necessary one."],
      ["Indifferent; it's too abstract", "Lewis suspects that's how it feels before the law is applied to yourself. Step three is the place to look again."],
    ],
    s: "If whatever is behind the universe cares about goodness, and we've all broken its law, that isn't comforting. It's alarming. Lewis says Christianity only makes sense once you feel that. It's medicine, and medicine only matters to someone who knows they're sick.",
    l: [
      "The power we've found cares about right conduct. If it isn't good, our efforts to be good are hopeless in the long run. If it is, we're making ourselves its enemies every day. Goodness is both our great safety and our great danger.",
      "This is the point, Lewis says, where Christianity starts to make sense. It tells people to repent and promises forgiveness, so it has nothing to say to people who don't think they've done anything wrong.",
      "He also heads off the charge that this is backward-looking. If you've taken a wrong turn, going back is the most progressive thing you can do.",
    ],
    pic: "A sum that's gone wrong doesn't come right by pressing on. You go back to where the mistake was and work forward again.",
    ob: "This feels like manufacturing guilt in order to sell a cure.",
    re: "Lewis isn't inventing the standard or the failure; both come from the reader's own conduct in steps one to three. If those steps hold, the unease is just honesty.",
    c: "If the power behind the moral law is good and we've broken that law, we're in real trouble, and we need help, not just advice.",
    dep: [3, 5],
    d: [
      {
        k: "This sounds like guilt-tripping",
        a: "It would be if Lewis invented the guilt. He doesn't. He points to the standard you already use on others and the excuses you already make. He isn't asking you to feel worse than the facts warrant, only to face them. A doctor who tells you about a real illness isn't guilt-tripping you. The only question is whether steps 3 and 5 are true.",
        t: "Is there a difference between being made to feel guilty and realizing you actually are?",
        c: "Critics argue that religious framing can inflate ordinary failings into a cosmic crisis.",
      },
      {
        k: "A good God would just forgive",
        a: "Lewis would say forgiveness is exactly what Christianity offers. But forgiveness only means something if there's a real wrong to forgive. A God who shrugged at cruelty wouldn't be good; he'd be indifferent. Think of a parent who never minds anything a child does. We don't call that love. Real goodness both cares about wrong and wants to restore the person who did it.",
        t: "Would you want a judge who let everyone off, no matter what they did? Why not?",
        c: "Some theologians put more weight on God's unconditional acceptance than Lewis does.",
      },
      {
        k: "I don't feel uneasy at all",
        a: "That's honest, and Lewis would take it seriously. He'd ask whether the unease is missing because the situation is fine, or because it hasn't been applied personally yet. Most of us think about morality in terms of other people's failures. Try turning steps 1 to 3 on yourself, quietly and specifically. Lewis's bet is that the unease shows up when the abstract becomes personal.",
        t: "Think of the person you've treated worst. Imagine perfect goodness looking at that moment with you.",
        c: "Some people genuinely don't experience this, which is a real limit of any argument that leans on experience.",
      },
    ],
  },
  {
    p: 2,
    t: "Too simple",
    q: "For years Lewis was an atheist. His main argument: the universe is cruel and unjust, so there can't be a God. What flaw did he eventually find in it?",
    o: [
      ["There isn't one; it's a strong argument", "It feels strong. But try to say what “unjust” means in a universe with no real standard of justice."],
      ["He had to borrow the idea of “just” from somewhere", "That's exactly what Lewis noticed. You can't call a line crooked without some idea of a straight one."],
      ["The universe isn't really that cruel", "Lewis never denied the cruelty. His problem was where his standard for judging it came from."],
    ],
    s: "Lewis was an atheist because the world seemed so cruel and unfair. Then he asked: where did I get the idea of fair? You can't call a line crooked unless you know what straight is. His case against God depended on justice being real.",
    l: [
      "Lewis's case against God was that the universe seemed so cruel and unjust. But where had he got the idea of just and unjust? Nobody calls a line crooked without some idea of a straight line. If the whole show was senseless, his idea of justice was just a private notion, and his argument collapsed.",
      "He applies the same logic to meaning. If the universe had no meaning, we'd never have discovered it has none, just as creatures in a world without light would never know it was dark.",
      "Then he sets aside pantheism: the view that God is everything and beyond good and evil, so a cancer is as divine as a cure. Christianity says the opposite. God made the world, and much in it has gone wrong against his will, which is why Lewis calls it a fighting religion.",
    ],
    pic: "No one calls a line crooked who has never seen a straight one.",
    ob: "The problem of evil cuts both ways. Calling evil real may point to a moral standard, but if a good and powerful God exists, why so much suffering?",
    re: "Lewis agrees this is the hard question, and takes it up in the next two steps and in The Problem of Pain. Here he claims only that the complaint itself assumes a real standard of good.",
    c: "Calling the universe unjust requires a real idea of justice, so atheism is too simple; and a God beyond good and evil doesn't fit the moral law either.",
    dep: [4, 5],
    d: [
      {
        k: "Evil still disproves a good God",
        a: "Lewis felt that force himself and wrote a whole book on it. His point here is narrower. Calling the world evil requires a real standard of good. So the problem of evil can't get you to “nothing is really good or evil.” It can only push you toward a world where real good exists but something has gone wrong, which is the Christian picture. The next two steps take on why God would allow it.",
        t: "Try stating the problem of evil without using the words good, bad, fair or unjust.",
        c: "Atheists reply that they can argue from the believer's own standard: if your God is good, evil is a problem for you, whatever I believe.",
      },
      {
        k: "Justice is a human idea",
        a: "If justice is only a human idea, then “the universe is unjust” just means “I don't like how the universe works.” That's a much weaker complaint, and it can't disprove anything. Lewis noticed his atheism relied on injustice being real, not merely disliked. You can hold that justice is a human idea, but then you lose the argument from injustice. You can't have both.",
        t: "When you hear about a child being abused, is your reaction “I dislike that” or “that is wrong”?",
        c: "Some atheists accept that justice is human-made and argue that's enough to hold a supposedly perfect God to his own standard.",
      },
      {
        k: "Why not “God is everything” instead?",
        a: "Pantheism says everything is divine, beyond good and evil. That sounds peaceful, but it means a cancer is as divine as a cure, and a torturer as divine as his victim. It can't call anything wrong. Most people can't live that way: we fight cancer and we stop torturers. Christianity says God made the world good and things in it really have gone wrong, which matches how we actually respond.",
        t: "Could you comfort someone at a funeral by telling them the death was just as divine as the life?",
        c: "Eastern traditions are more nuanced than Lewis's summary, and many distinguish levels of reality in ways he doesn't address.",
      },
    ],
  },
  {
    p: 2,
    t: "Two equal powers?",
    q: "Suppose there are two equal and independent forces in the universe, one good and one bad. When you call one of them “good,” what are you doing?",
    o: [
      ["Saying which one I prefer", "Then the bad power could call itself good with equal right, and neither is really better. That's not what we mean."],
      ["Measuring both against a standard above them", "That's Lewis's point. And whatever that standard is, it, not the “good power,” is the real ultimate."],
      ["Simply describing them", "But “good” isn't a neutral description like “larger.” It's a verdict, and a verdict needs a standard."],
    ],
    s: "What if there are two equal forces, good and evil? Lewis says calling one “good” means you're judging both by a higher standard. And evil turns out to be a parasite: it always uses good things, like pleasure or power, in twisted ways. Evil is good gone wrong, not an equal rival.",
    l: [
      "Lewis took dualism seriously; he thought it the most sensible creed after Christianity. But it breaks down. If you call one power good, you're judging both by a standard beyond them, and that standard is the real ultimate.",
      "Evil also turns out to be parasitic. Nobody does wrong purely because it's wrong. Cruelty is done for pleasure, money or power, which are good things pursued wrongly. You can be good simply for goodness' sake, but no one is bad simply for badness' sake. So the bad power must be a good being that went wrong, not an equal.",
      "That gives the Christian picture: good territory under enemy occupation, with the rightful king landed in disguise, calling on us to help undermine the occupation.",
    ],
    pic: "Enemy-occupied territory, with the rightful king already landed in disguise.",
    ob: "Some people do seem to do evil for its own sake. Sadism looks like cruelty enjoyed for itself.",
    re: "Lewis's answer is that the sadist is still pursuing something good, such as pleasure or a feeling of power, by a twisted route.",
    c: "Evil isn't an equal rival to good but good gone wrong, which makes the world good territory under enemy occupation.",
    dep: [7],
    d: [
      {
        k: "Some people seem purely evil",
        a: "Look closely at even the worst cruelty. The torturer wants something: power, pleasure, revenge, relief from his own pain. Those are good things in themselves, wanted in a wrong way. Lewis's point is that no one chooses badness for its own sake the way people can choose goodness for its own sake. Evil always borrows from good, which is why it's a parasite and not an equal.",
        t: "Try to describe something evil that isn't the twisting of a good thing like life, love, pleasure or power.",
        c: "Some philosophers argue that at least some acts, like gratuitous cruelty, are chosen for their badness alone.",
      },
      {
        k: "Good and evil are balanced, like yin and yang",
        a: "Balance sounds wise, but we never actually treat them as equal. We don't think rescuing a child and drowning one are two equally valid options. We rank them, every time. Once you rank good above evil, you've admitted a standard that isn't neutral. Lewis says that standard, not either force, is ultimate, and it's on the side of good.",
        t: "Would you be content raising a child to value cruelty and kindness equally?",
        c: "Yin and yang in Chinese thought isn't really a moral dualism, so this objection may misread that tradition.",
      },
      {
        k: "“Enemy-occupied territory” sounds like a fairy tale",
        a: "It's an image, not a technical claim. But think about what it explains: a world that is clearly beautiful and good, and also clearly broken. Nature that produces both sunsets and cancer. People capable of both heroism and atrocity. The occupation picture fits both halves. Pure materialism struggles to call anything broken, and pure optimism can't explain the breakage.",
        t: "Does the world feel more like a machine running fine, or a good place that has gone wrong?",
        c: "Skeptics answer that a mixed world is exactly what blind natural processes would produce.",
      },
    ],
  },
  {
    p: 2,
    t: "Why allow it?",
    q: "If you could create beings, would you rather they could only ever do right, like well-built machines, or be free to choose, including the freedom to choose wrong?",
    o: [
      ["Only able to do right", "Then they could never love you or each other; they could only operate correctly. Lewis thinks that world would hardly be worth making."],
      ["Free, even with the risk", "That's the bet Lewis says God made: real love requires real freedom."],
      ["Free, but without the risk", "That's the question at the heart of the problem of evil. Lewis's answer is that freedom to choose good is also freedom to choose evil."],
    ],
    s: "Why would a good God allow evil? Lewis's answer: love requires freedom. A world of robots who could only do right would have no real love in it. Freedom makes evil possible, and God judged it worth the risk.",
    l: [
      "God created beings with free will, which means beings who can go wrong. Free will is what makes evil possible. But without it there could be no real love, goodness or joy, and a world of creatures that worked like machines would hardly be worth making.",
      "What went wrong is that free creatures tried to set up on their own, as if they could be happy apart from the one who made them. But we were made to run on God, the way a car is made to run on petrol and won't run properly on anything else. That's why so much of human history is people trying to find something other than God to make them happy.",
    ],
    pic: "A car built to run on petrol won't run well on anything else. Lewis says we were built to run on God.",
    ob: "Free will explains the harm people do to each other, but not earthquakes or childhood cancer.",
    re: "Lewis addresses natural suffering in The Problem of Pain, and admitted in A Grief Observed that arguments don't remove the pain. This remains the most debated question in the whole case.",
    c: "A world with real love requires real freedom, and real freedom makes evil possible.",
    dep: [8],
    d: [
      {
        k: "What about earthquakes and disease?",
        a: "This is the hardest part, and Lewis knew it. Free will covers what people do to each other. For natural suffering, his answer in The Problem of Pain is that free creatures need a stable world with fixed laws, like fire that burns, so that their choices actually matter. The same fire that warms can burn. Christianity also says the natural world itself is caught up in the brokenness. Lewis admits this doesn't take the pain away.",
        t: "Imagine a world where fire never burned anyone who didn't deserve it. Could anyone make a real choice in it?",
        c: "Many find natural suffering, like childhood cancer, the strongest argument against a good God, and say the stable-world reply doesn't cover its scale.",
      },
      {
        k: "God could have made free people who never sin",
        a: "That's a live philosophical debate. Lewis's view is that freedom you can't misuse isn't really freedom. If God guaranteed every choice came out right, the choices wouldn't be ours. Picture a child who can only obey because they're programmed to: you'd have obedience, but not love. Christians do hope for a future where free people never choose evil, but as people who have already chosen.",
        t: "If someone could only ever say yes to you, would their yes mean anything?",
        c: "The philosopher J. L. Mackie argued that an all-powerful God could create free beings who always choose rightly.",
      },
      {
        k: "There's just too much suffering",
        a: "Lewis doesn't pretend to measure it. In A Grief Observed, written after his wife died, he says the arguments did nothing for the pain. What he held onto is that God didn't stay outside the suffering. The Christian claim is that God entered it, in Jesus, and suffered it himself. That doesn't explain each case, but it changes what kind of God we're talking about.",
        t: "Would it matter to you if God had suffered too?",
        c: "Critics answer that God sharing in suffering doesn't justify allowing it in the first place.",
      },
    ],
  },
  {
    p: 3,
    t: "The shocking claim",
    q: "If you step on my foot and I forgive you, that makes sense. If you step on someone else's foot and I announce that I forgive you, what would that mean?",
    o: [
      ["Nothing; it would be absurd", "It would be, for anyone except the one person who is wronged in every wrong."],
      ["That I see myself as the injured party in every wrong", "That's Lewis's reading of what Jesus was doing when he forgave people's sins."],
      ["Maybe I'm speaking on the victim's behalf", "Possible, but Jesus never says “on behalf of.” He forgives as if he were the one chiefly offended."],
    ],
    s: "Lewis says God prepared people in three ways: conscience, ancient stories about a god who dies and rises, and the Jewish people. Then a Jewish man showed up forgiving people's sins against others. That only makes sense if he was claiming to be God, the one wronged in every wrong.",
    l: [
      "What did God do about the rebellion? Lewis names three things. He left us conscience. He sent what Lewis calls good dreams: stories scattered through pagan religions of a god who dies, comes back to life, and gives life to people. And he chose one people, the Jews, and spent centuries teaching them what kind of God he is.",
      "Then comes the shock. Among the Jews, for whom God meant the one Creator utterly distinct from his world, a man appears who talks as if he were God. He claims to forgive sins, including sins against other people. That only makes sense if he really is the one offended in every offense; in other words, God.",
    ],
    pic: "Forgiving a wrong done to someone else is either nonsense or a claim to be the one wronged in every wrong.",
    ob: "Did Jesus actually claim to be God? Some scholars argue the strongest claims appear in John, the latest Gospel.",
    re: "Defenders point to divine claims in the earliest Gospel too, like forgiving sins in Mark 2 and the trial in Mark 14, and to Paul's letters, written within about twenty years.",
    c: "God prepared humanity through conscience, myth and the Jewish people; then a man appeared who spoke and acted as if he were God.",
    dep: [6, 9],
    d: [
      {
        k: "Jesus never actually claimed to be God",
        a: "He rarely said the words outright, but his actions made the claim. He forgave sins, which his audience said only God can do. He accepted worship. He said he would judge the world. At his trial, Mark records him applying a divine title to himself, and the high priest calls it blasphemy. His Jewish listeners weren't confused: they tried to stone him for it. Paul, writing within about twenty years, already treats him as divine.",
        t: "Why would devout Jewish monotheists start worshipping a man unless he gave them reason to?",
        c: "Scholars like Bart Ehrman argue the high claims about Jesus developed in stages after his death.",
      },
      {
        k: "The dying-and-rising myths mean it was copied",
        a: "Lewis knew those myths well; he studied them for a living. He turns the argument around. If God was preparing humanity, you'd expect hints of the true story in human imagination; Lewis calls them good dreams. The difference is that the Gospel story is set in a real place and time, under a named Roman governor, with eyewitnesses. Myth says “once upon a time.” The Gospels say “under Pontius Pilate.”",
        t: "Is a story less likely to be true because people had long hoped for something like it?",
        c: "Many scholars think the parallels between Jesus and pagan dying gods are weaker than both popular skeptics and Lewis assumed.",
      },
      {
        k: "Maybe he meant it symbolically",
        a: "The setting rules that out. In India, a man might say he was one with God and mean something mystical. But Jesus was a Jew, and to Jews God was the one Creator, utterly separate from his world. A Jew claiming to forgive all sins was making the most shocking claim possible in that culture. His enemies certainly didn't take it symbolically.",
        t: "If a symbolic claim was about to get you executed for blasphemy, wouldn't you clarify it?",
        c: "Some argue Jesus saw himself as God's unique agent, a role his culture recognized, without claiming to be God himself.",
      },
    ],
  },
  {
    p: 3,
    t: "Not just a good teacher",
    q: "A man claims to be God, to forgive all sins, and to return at the end of time to judge the world. Can he be “just a great moral teacher”?",
    o: [
      ["Yes, his teaching is great regardless", "Lewis says this is the one option that's off the table. Great human teachers don't claim to be God."],
      ["No, the claims are too big for that", "That's Lewis's argument. The claims force a much bigger choice."],
      ["I'm not sure", "Fair. This is where the most serious disagreement lives, and the deep dive is built for it."],
    ],
    s: "People like to call Jesus a great moral teacher but not God. Lewis says that's the one option we don't have. A man who claimed what Jesus claimed is either deluded, a deceiver, or telling the truth. “Nice teacher” isn't on the table.",
    l: [
      "This is the most famous passage in the book. People often try to admire Jesus as a great teacher while rejecting his claim to be God. That, Lewis says, is the one thing we can't consistently say. A mere man who said what Jesus said wouldn't be a great teacher. He would be a lunatic, on the level of a man who believes he's a poached egg, or else something diabolical.",
      "So you have to choose. Either this man was and is the Son of God, or he was a madman or something worse. You can dismiss him as a fool, reject him as a demon, or worship him as Lord and God. What you can't do is offer him polite approval as a wise human teacher.",
      "The tidy label “Liar, Lunatic, or Lord” came later, popularized by Josh McDowell. Lewis's own wording was blunter.",
    ],
    pic: "Three doors: madman, deceiver, or Lord. The comfortable fourth door, “just a good teacher,” is painted on the wall.",
    ob: "The best-known objection adds a fourth option: legend. If his followers added the divine claims later, none of the three options is forced.",
    re: "Defenders answer that the Gospels were written within living memory of eyewitnesses, and that first-century Jewish monotheism was the least likely soil for a legend of a man being God. Bart Ehrman and Richard Bauckham take opposite sides on exactly this.",
    c: "Given what he claimed, Jesus wasn't merely a great moral teacher: he was deluded, deceptive, or telling the truth.",
    dep: [10],
    d: [
      {
        k: "The Gospels could be legend",
        a: "This is the most important challenge, so it deserves care. The Gospels were written roughly 30 to 60 years after Jesus, while eyewitnesses were still alive. Paul's letters, earlier still, quote creeds that may date to within a few years of the crucifixion. Legends usually take generations to grow. And the Gospels keep embarrassing details, like the disciples' failures and women as the first witnesses, which legend-makers tend to leave out.",
        t: "What would you expect a made-up story to look like? Does the Gospel story match that?",
        c: "Critical scholars like Bart Ehrman accept that Jesus existed but argue the divine claims are later development, and this remains genuinely debated.",
      },
      {
        k: "He could have been sincerely mistaken",
        a: "Lewis would ask what that would look like. A sincere man who believes he is God, can forgive everyone's sins, and will judge the world isn't mildly mistaken. That's about as deep as a delusion gets. Yet his teaching is famously sane, wise and psychologically sharp. A delusion that large usually shows up in the rest of a person's life, and the people who knew him didn't describe him that way.",
        t: "Can you think of anyone with a delusion that large whose other teaching was as wise as the Sermon on the Mount?",
        c: "Some argue Jesus expected the world to end soon and it didn't, which they see as evidence he could be mistaken.",
      },
      {
        k: "His followers just exaggerated",
        a: "Then you'd have to explain why. They gained nothing from it. Most were persecuted, and several were reportedly executed. Turning a dead teacher into God would also have been unthinkable for first-century Jews. And it happened fast: Paul, a former persecutor, was preaching the risen Jesus within a few years. People die for things they believe are true, but rarely for things they know they made up.",
        t: "Would you face execution for a story you knew you had embellished?",
        c: "Skeptics answer that dying for a belief shows sincere conviction, not that the belief is true.",
      },
    ],
  },
  {
    p: 3,
    t: "The perfect penitent",
    q: "Do you need to understand exactly how food nourishes your body before dinner can nourish you?",
    o: [
      ["No", "Lewis makes the same point about Christ's death: the fact comes first, the theories second."],
      ["Yes", "Then very few people in history have ever been fed. Lewis thinks the same logic applies here."],
      ["It helps to understand it", "Lewis agrees it helps, and offers his own picture, but insists the picture isn't the thing itself."],
    ],
    s: "Christians believe Jesus' death somehow puts us right with God. Lewis says you don't need to know exactly how, any more than you need to understand digestion to be fed by dinner. His picture: we needed to surrender and turn back, but only someone perfect could do that fully, so God became human to do it with us.",
    l: [
      "The central Christian belief, Lewis says, is that Christ's death has somehow put us right with God and given us a fresh start. Theories about how it does that are secondary, and Christians disagree about them.",
      "Then he offers the picture he finds most helpful. The way back is repentance: laying down our arms, surrendering, unlearning self-will. That's a kind of death. The catch: the people who most need to repent are the least able to, and the only one who could do it perfectly wouldn't need to.",
      "But if God became a man, he could surrender and die as a human, perfectly, and we could share in that, the way a child learns to write by having the teacher's hand guide theirs.",
    ],
    pic: "If you're drowning, you don't refuse a rope from someone because they still have one foot on the bank. Their advantage is the whole point.",
    ob: "The idea that an innocent person is punished in place of the guilty strikes many people as unjust.",
    re: "Lewis felt that too, which is why he leans on the “perfect penitent” picture instead of a law-court one. Christians hold several different models of the atonement.",
    c: "Christ's death puts us right with God and gives us a fresh start; how it works matters less than that it works.",
    dep: [6, 11],
    d: [
      {
        k: "Why would anyone need to die?",
        a: "Lewis's picture isn't about God needing blood. It's about what repentance really is: giving up the self-will that got us into trouble, which is a kind of dying to yourself. We can't do that fully on our own; the worse we are, the less able we are. God, as a man, could do it perfectly, all the way to death, and let us share in it. It's less a payment than a rescue.",
        t: "Think of a time you had to give up your pride to fix a relationship. Did it feel like a small death?",
        c: "Critics argue that no model of the atonement fully explains why forgiveness required a death.",
      },
      {
        k: "Punishing an innocent person is unfair",
        a: "Lewis agreed that, pictured as a courtroom where an innocent man is punished instead of the guilty, it seems wrong. That's why he preferred other pictures. And Christianity doesn't claim a third party was punished: the one who died is God himself, taking the cost on himself rather than charging it to someone else. When someone forgives a big debt, they absorb the loss.",
        t: "When you forgive someone who really wronged you, who pays the cost?",
        c: "Many critics, and some Christians, reject the punishment model entirely, and theologians hold several competing views.",
      },
      {
        k: "I don't feel I need saving",
        a: "Lewis wouldn't try to argue you into the feeling. He'd point you back to steps 3 and 6. If you fall short of your own standard, and that standard comes from goodness itself, you're in a hole you can't climb out of alone. A drowning person who doesn't feel wet is still drowning. Lewis also thinks the need becomes clearest by trying hard to be good, and failing.",
        t: "Try for one week to fully live up to your own standards. Notice what happens.",
        c: "Some people experience their moral life as steady growth rather than failure, and don't recognize Lewis's picture.",
      },
    ],
  },
  {
    p: 3,
    t: "Why not show up now?",
    q: "If God is real, why doesn't he show up in force and make himself undeniable?",
    o: [
      ["Because he isn't there", "That's the honest skeptic's answer, and the deep dive gives it its strongest form."],
      ["Because then we couldn't choose freely", "That's Lewis's answer: overwhelming force would end the choosing."],
      ["He did, in Jesus", "Lewis would say yes, but in disguise, which is exactly the point."],
    ],
    s: "Why doesn't God just appear and settle it? Lewis says when he does, it will be the end of the story, not a new chapter. Right now he holds back so we can choose freely. Once the playwright walks on stage, the play is over.",
    l: [
      "Christians believe God will one day come openly and in force. Lewis asks people to consider what that would mean: not a better chapter of the story, but its end.",
      "God is holding back, Lewis says, to give us the chance to join his side freely. Once he comes undisguised, it won't be the moment for choosing a side, but for discovering which side you've already chosen. The time to choose is now.",
    ],
    pic: "Once the playwright steps onto the stage himself, the play is over.",
    ob: "Philosopher J. L. Schellenberg argues that a perfectly loving God would make sure every honest seeker could find him. Some sincerely search and don't.",
    re: "Defenders, following Lewis, answer that some hiddenness protects a free, uncoerced response. Both sides agree it's a serious question.",
    c: "God holds back from overwhelming us so we can choose him freely, but that window won't stay open forever.",
    dep: [11],
    d: [
      {
        k: "Honest searchers don't find him",
        a: "That's a real experience for many people, and J. L. Schellenberg built a serious argument from it. Lewis would say God wants more than our agreement; he wants a free relationship, and overwhelming evidence would force it. He'd also say God tends to be found in living it, not only in arguing about it, which is why Christians invite people to try praying, reading and acting on it.",
        t: "Have you ever looked for God in practice, by praying honestly or acting on it, rather than only in argument?",
        c: "Schellenberg argues a loving God would make at least the possibility of relationship available to every sincere seeker, which seems not to happen.",
      },
      {
        k: "More evidence wouldn't take away freedom",
        a: "Lewis would say it depends how much. People can know the truth and still choose wrong; we do it all the time. But if God appeared in full, undeniable glory, there would be no room left for trust or love freely given. You'd be awed into compliance. Lewis thinks God would rather be loved than obeyed out of fear, so he comes quietly, the way he did in Jesus.",
        t: "Would you love someone more because they could overwhelm you, or because they chose not to?",
        c: "Critics point out that in the Bible itself, people who saw God directly still had free choice.",
      },
      {
        k: "A deadline feels unfair",
        a: "Lewis's view is that the waiting is mercy. Every day God holds back is another day people have to turn around. The end comes when it comes, and Lewis says it will reveal which side you already chose rather than catch you out. The point of this step is urgency, not threat: the choice is real, and it's open now.",
        t: "If an offer stays open only for a while, would you want more time, or a clear answer now?",
        c: "Some see judgment at the end of time as an unfair consequence for honest doubt.",
      },
    ],
  },
  {
    p: 4,
    t: "Three jobs of morality",
    q: "A fleet of ships sets out on a voyage. What has to go right for the voyage to succeed?",
    o: [
      ["The ships mustn't crash into each other", "True, and that's what most people mean by morality. Lewis says it's only one of three things."],
      ["Each ship must be seaworthy", "Yes. And you can't keep ships from colliding if their steering is broken."],
      ["Both, and they must be heading for the right port", "That's Lewis's full picture: three jobs, not one."],
    ],
    s: "Lewis compares morality to a fleet of ships. They need to avoid crashing into each other, each ship needs to be seaworthy, and they all need to be heading to the right port. Most people only think about the first. If we live forever, what's going on inside us matters far more than we think.",
    l: [
      "Morality has three jobs, like a fleet at sea: the ships mustn't collide (fair play between people), each ship must be seaworthy (what goes on inside each person), and the fleet must be heading for the right destination (what human life is for). Modern people mostly think about the first.",
      "But you can't get good behavior between people out of people who are bad inside. And if each person lives forever, the inner self matters immensely more than any nation or civilization.",
      "Virtue is a quality of character, not a checklist of correct actions, like a tennis player whose muscles have been trained until they can be relied on. The four classic virtues he names are prudence, temperance, justice and fortitude.",
    ],
    pic: "A fleet only succeeds if the ships avoid each other, each ship is sound, and all of them are sailing for the right port.",
    ob: "A secular person can embrace all three jobs, decency, character and purpose, without God.",
    re: "Lewis would agree they can do a great deal. His claim is that the third job, what humans are ultimately for, can't be settled without asking whether there's a purpose behind the universe.",
    c: "Morality isn't only about not harming others; it's also about the inner self and what humans are for, which matters infinitely more if we live forever.",
    dep: [11],
    d: [
      {
        k: "Just don't hurt anyone; that's enough",
        a: "It's a good start, and Lewis agrees it matters. But can you reliably avoid hurting others when your own steering is broken? Anger, pride and selfishness inside us are what cause the collisions. You can't get good relationships out of broken people. That's why the second job, the inner life, isn't private. It spills onto everyone around you.",
        t: "Think of the last time you hurt someone. Did it start with what you did, or with something going on inside you?",
        c: "Many ethicists think a decent society needs only fair rules, leaving inner life to each person.",
      },
      {
        k: "I don't believe we live forever",
        a: "Then this step leans on earlier ones, which is fair. Lewis's point is conditional: if Christianity is true, every person outlasts every nation and civilization. That would change everything about how much a single person matters. Even if you're not there yet, ask how you'd treat people differently if every one of them were going to exist forever.",
        t: "How would you treat the most annoying person you know if you believed they would live forever?",
        c: "Skeptics answer that a finite life can matter just as much, and maybe more because it's brief.",
      },
      {
        k: "What's the “right port” anyway?",
        a: "That's the question Lewis thinks modern people skip. You can't know what makes a good life without knowing what a human is for. A knife is good if it cuts, a car if it drives. Christianity's answer is that humans are made for God, the way a car is made to run on its proper fuel. Without some answer, morality shrinks into traffic rules.",
        t: "Try finishing this sentence honestly: human beings are for...",
        c: "Secular philosophers offer alternatives, such as flourishing, happiness, or meaning we create for ourselves.",
      },
    ],
  },
  {
    p: 4,
    t: "The great sin",
    q: "Which vice do almost all of us dislike most in other people, while hardly noticing it in ourselves?",
    o: [
      ["Dishonesty", "A close candidate, but Lewis names something people are even less likely to admit to."],
      ["Pride", "That's Lewis's answer. He calls it the great sin."],
      ["Greed", "Lewis would say greed is often pride in disguise: we want more mainly to have more than others."],
    ],
    s: "Lewis calls pride the worst sin, worse than lust or greed. Pride is competitive: it isn't about having something, it's about having more than someone else. And a proud person is always looking down, so they can't see anything above them.",
    l: [
      "Lewis calls pride the great sin. Next to it, he says, sins of appetite and temper are minor. Pride is the state of mind most completely opposed to God.",
      "Pride is essentially competitive. People aren't proud of being rich, clever or good-looking, but of being richer, cleverer or better-looking than someone else. That's why it's the great source of enmity between people.",
      "And it blinds us to God. Someone always looking down can't see what's above him. Lewis's test is sobering: believing you're free of conceit is a strong sign you're full of it.",
    ],
    pic: "Someone who is always looking down can't see what's above him.",
    ob: "Isn't some pride healthy, like pride in good work or in your children?",
    re: "Lewis agrees. Enjoying praise from someone you love, or warmly admiring your children, isn't the sin. The vice is the pleasure of being above others.",
    c: "Pride, putting yourself at the center and above others, is the root vice that blocks us from God and from each other.",
    dep: [6],
    d: [
      {
        k: "Some pride is healthy",
        a: "Lewis agrees. Being glad when someone you love praises you, or being warmly proud of your kids, isn't the sin. The vice is the competitive kind, where your satisfaction depends on being above others. A good test is whether you'd still enjoy something if everyone had it. If the pleasure disappears when others catch up, it was pride, not enjoyment.",
        t: "Think of something you're proud of. Would you still enjoy it if everyone else had it too?",
        c: "Psychologists distinguish healthy self-respect from hubris, which roughly matches Lewis's distinction.",
      },
      {
        k: "Isn't murder worse than pride?",
        a: "In its effect on others, obviously. Lewis's claim is about roots. He thinks pride is the soil most other sins grow in: we lie, cheat and even kill to protect our image and position. Pride also blocks the cure. A greedy person can know they have a problem. A proud person, almost by definition, thinks they're fine, so they never ask for help.",
        t: "Think of a conflict in your life. How much of it was about who was right rather than what was right?",
        c: "Some critics think Lewis's ranking reflects Christian tradition more than ordinary moral sense.",
      },
      {
        k: "I'm not a proud person",
        a: "Lewis would smile at that one. His point is that pride hides from its owner: the more of it you have, the more you resent it in others and the less you see it in yourself. A quick check: how much does it bother you when someone ignores you, talks down to you, or gets credit you deserved? The sting is pride's fingerprint.",
        t: "Notice the next time you're annoyed that someone didn't notice you. Just notice it.",
        c: "This argument can feel impossible to disprove, since denying it counts as evidence for it.",
      },
    ],
  },
  {
    p: 4,
    t: "Love as a choice",
    q: "You're asked to love a neighbor you genuinely dislike. What's the most realistic first step?",
    o: [
      ["Wait until I feel warmer toward them", "Lewis thinks that wait can last forever. Feelings tend to follow actions more than the other way around."],
      ["Act as if I loved them", "That's Lewis's advice. Do someone a kindness and you'll find you dislike them less."],
      ["Keep my distance", "Understandable, but Lewis would say it leaves the dislike in charge."],
    ],
    s: "“Love your neighbor” doesn't mean you have to like them. Think about how you love yourself: you don't always like yourself, but you always want good for yourself. Lewis says act as if you love someone, and the feeling often follows.",
    l: [
      "Loving your neighbor as yourself doesn't mean feeling fond of them. You don't always like yourself, but you go on wishing your own good. That's the love meant: wishing someone's good even while you hate what they've done. It's how you can hate the sin but not the sinner, because you already do it every day with your own.",
      "So Christian love is a matter of the will, not the feelings. Act as if you loved the person, and you'll find yourself disliking them less. The rule runs the other way too: the more cruelty people do, the more they come to hate.",
    ],
    pic: "You don't always like yourself, but you never stop wishing yourself well. That's the love Christians are asked to give.",
    ob: "Doesn't “act as if you loved them” risk becoming fake?",
    re: "It isn't pretending to feel something; it's choosing to do good. Warm feeling is welcome if it follows, but the love is real without it.",
    c: "Christian love is a matter of the will: wishing someone's good, even when you don't like them, and acting on it.",
    dep: [14],
    d: [
      {
        k: "Acting loving when I don't feel it is fake",
        a: "Lewis would say it's the opposite of fake. Fake is pretending to feel something. Love, as Christianity means it, is a choice to do good for someone, and you can make that choice honestly whatever you feel. Think of parents up at 3 a.m. with a sick baby: they may feel exhausted and resentful, and their love is completely real.",
        t: "Do one kind thing this week for someone you dislike, without telling them why. See what happens.",
        c: "Some argue love without feeling is really just duty, and calling it love stretches the word.",
      },
      {
        k: "Some people don't deserve love",
        a: "You already love one person who doesn't always deserve it: yourself. You wish yourself well even when you've done badly. Christian love asks you to extend that same wish to others. It doesn't mean approving of what they do, or giving up on justice. It means not wishing them ruin.",
        t: "Think of someone who wronged you. Do you hope they change, or hope they suffer?",
        c: "Critics worry this can pressure victims to forgive before justice has been done.",
      },
      {
        k: "Forgiveness means letting people off",
        a: "Forgiveness isn't saying the wrong didn't matter, and it doesn't rule out consequences. You can forgive a thief and still testify at his trial. Forgiveness means giving up your claim to revenge and wanting the person's good. Lewis admits it's one of the hardest things Christianity asks, and suggests starting small, with minor grudges, before the big ones.",
        t: "Is there a small grudge you could let go of today?",
        c: "Some argue forgiveness should wait on the wrongdoer's repentance, which Lewis doesn't require.",
      },
    ],
  },
  {
    p: 4,
    t: "The desire nothing satisfies",
    q: "Think of something you longed for and eventually got: a trip, a job, a relationship. Did it fully satisfy the longing? What do you conclude?",
    o: [
      ["It was the wrong thing; next time I'll find the right one", "Lewis calls this the Fool's way: always chasing, always blaming the object."],
      ["Longing is youthful romance; lower your expectations", "Lewis calls this the way of the disillusioned Sensible Man. Safe, but it shuts the question down."],
      ["The longing points beyond this world", "That's Lewis's conclusion, the third way he offers."],
    ],
    s: "Have you ever gotten something you really wanted and still felt something was missing? Lewis says that ache is a clue. Hunger points to food, thirst to water. A longing nothing on earth can fill suggests we were made for something beyond it.",
    l: [
      "Most people who look honestly into their hearts, Lewis says, find they want something nothing in this world gives them. There are three responses. The Fool blames the things and keeps chasing. The disillusioned Sensible Man decides the longing was childish and settles. The Christian takes a third view.",
      "Creatures aren't born with desires unless satisfaction for those desires exists. A baby feels hunger, and there is food. A duckling wants to swim, and there is water. So if I find a desire no experience in this world can satisfy, the most probable explanation is that I was made for another world.",
    ],
    pic: "Hunger implies food; thirst implies water. A longing nothing on earth can satisfy hints at something beyond it.",
    ob: "Wanting something doesn't make it exist. People want to fly, or to live forever.",
    re: "Lewis's claim is about built-in desires shared by a kind of creature, not wishes for particular things, and he calls it the most probable explanation, not a proof.",
    c: "We carry a desire no earthly experience satisfies, and the most likely explanation is that we were made for something beyond this world.",
    dep: [],
    d: [
      {
        k: "Wanting something doesn't make it real",
        a: "Agreed, for particular wishes. People want to fly or win the lottery. Lewis's point is about built-in desires that every human has. In nature, natural hungers match real things: hunger and food, thirst and water, loneliness and friendship. If we have a built-in longing nothing in this world satisfies, it's at least reasonable to think it matches something real beyond this world. He calls it the most probable explanation, not a proof.",
        t: "Can you think of any natural, universal human desire for which nothing at all exists to meet it?",
        c: "Skeptics answer that evolution may simply have built in restlessness to keep us striving.",
      },
      {
        k: "Everyone's just restless",
        a: "Lewis would ask what the restlessness is for. Restlessness that keeps us chasing food or status makes evolutionary sense. But this longing is odd: it shows up most strongly in moments of beauty, in music, nature or love, when nothing practical is at stake. It points beyond survival. Lewis described his whole life as following this longing, and finding that it led somewhere.",
        t: "When have you felt the strongest longing? Was it for something you could get, or something you couldn't name?",
        c: "Psychologists suggest beauty and nostalgia trigger longing for reasons that don't require any object beyond the world.",
      },
      {
        k: "I'm content; I don't feel this",
        a: "Lewis would be glad you're content, and would gently ask whether contentment and complete satisfaction are the same thing. Many content people still feel the pull at a sunset, a song, or a child's birth: a sense that this is a glimpse of something more. Lewis doesn't think everyone notices it at the same time. He thinks it's worth paying attention when it comes.",
        t: "Next time something beautiful stops you in your tracks, ask what exactly you're longing for.",
        c: "Not everyone reports this experience, which limits the argument to those who do.",
      },
    ],
  },
  {
    p: 4,
    t: "What faith is",
    q: "Your doctor has convinced you, with good evidence, that the anesthetic is safe. On the operating table, as the mask comes down, panic hits. Has the evidence changed?",
    o: [
      ["Yes; my panic is telling me something", "Lewis says no. The evidence is exactly what it was; only your mood has moved."],
      ["No, only my feelings changed", "That's Lewis's definition of the first kind of faith: holding on to what reason accepted when the mood turns."],
      ["I'd call off the operation", "Many would. Lewis's point is that moods shift even when nothing about the facts has."],
    ],
    s: "Faith isn't believing without evidence. Lewis says it's holding on to what your reason has accepted, even when your mood swings. Later it becomes something deeper: realizing you can't be good on your own, and trusting God to do it in you.",
    l: [
      "Lewis uses “faith” in two senses. The first: holding on to what your reason has accepted, despite changing moods. Faith isn't believing against the evidence; it's refusing to let a mood overturn what the evidence settled. That's why daily habits like prayer and reading matter: beliefs have to be fed.",
      "The second comes later. After someone has seriously tried to be good, they discover they can't manage it on their own. That bankruptcy is where real faith begins: not trusting God instead of trying, but handing the whole thing over and trusting him to do in you what you couldn't.",
    ],
    pic: "A child asks his father for money to buy the father a birthday present. The father is delighted, but nobody thinks he's any richer for it.",
    ob: "“Hold on despite your moods” could be used to defend any belief, including false ones.",
    re: "Lewis limits it to beliefs your reason has accepted on good grounds, and says he isn't asking anyone to believe against the weight of the evidence. What faith resists is mood, not argument.",
    c: "Faith is holding on to what reason has accepted despite changing moods, and, more deeply, trusting God to do in you what you can't do yourself.",
    dep: [12],
    d: [
      {
        k: "Faith means ignoring evidence",
        a: "Lewis says the opposite. He explicitly says he isn't asking anyone to believe against the weight of evidence. Reason does its work first. Faith is what keeps you from dropping a conclusion just because you're scared, tired or emotional. Everyone needs this: you trust a plane is safe even when turbulence makes your stomach drop. The evidence didn't change; your mood did.",
        t: "Think of something you believe is true but doubt when you're anxious. What does the doubt actually rest on?",
        c: "Critics argue religious faith often goes beyond the evidence in a way trusting a plane doesn't.",
      },
      {
        k: "This could keep you believing something false",
        a: "It could, if you never re-examined anything. Lewis's version is: follow the evidence, and when it settles a question, don't let moods unsettle it. New evidence or arguments should still change your mind. That's the difference between faith and stubbornness. A good scientist holds a well-supported theory through a bad day in the lab, and drops it when the data truly turns.",
        t: "What evidence would actually change your mind on this whole question, in either direction?",
        c: "Skeptics argue that in practice, faith communities make changing your mind costly, which tilts the scales.",
      },
      {
        k: "Trusting God instead of trying sounds lazy",
        a: "Lewis saw this coming. Faith doesn't mean you stop trying; it comes after you've tried hard and found you can't do it alone. Then you keep trying, but with God's help rather than willpower alone. It's like a child asking a parent for money to buy that parent a gift. The effort is real and the gift is real, but the resources were given.",
        t: "Is there a habit you've failed to change on willpower alone? What would help from outside look like?",
        c: "Some see this as discouraging moral self-reliance.",
      },
    ],
  },
  {
    p: 5,
    t: "Made or begotten",
    q: "A sculptor makes a statue. A father begets a son. What's the essential difference?",
    o: [
      ["No real difference; both produce something", "Lewis thinks the difference is everything."],
      ["What you beget is the same kind of thing as you; what you make isn't", "Exactly, and that difference sits at the heart of Christianity."],
      ["Begetting is natural; making is art", "Close. The key is what kind of thing results: a son is human like his father, while a statue is stone."],
    ],
    s: "A father begets a son: the same kind of being. A sculptor makes a statue: a different kind. Christians say God begot Jesus but made us, and wants to turn us from statues into living sons and daughters. Lewis explains the Trinity with dimensions: a cube is six squares and still one cube.",
    l: [
      "To beget is to produce something of your own kind; to make is to produce something of a different kind. Christians say God begot Christ but made us. We have natural, biological life, which Lewis calls Bios. God's own uncreated life he calls Zoe. Passing from one to the other would be like a statue coming to life.",
      "To show how God can be one and three, he uses dimensions. In one dimension you can only draw a line. In two you can draw a square. In three you can build a cube made of six squares. At the human level, one person is one being. At God's level, there is one Being who is three Persons.",
      "And the life of the Trinity isn't static. Lewis likens it to a dance, and the point of being a Christian is to be drawn into it.",
    ],
    pic: "A cube is six squares and still one cube. At a higher level, one Being can be three Persons.",
    ob: "One equals three is a contradiction.",
    re: "Christian doctrine says “one” in a different sense from “three”: one Being, three Persons. Critics, including many Jewish and Muslim thinkers, still find it incoherent or unnecessary.",
    c: "God doesn't just want better humans; he wants to bring us into his own life, the life of one God who is three Persons.",
    dep: [11],
    d: [
      {
        k: "The Trinity makes no sense",
        a: "It sounds like saying one equals three, but that's not the claim. The claim is one Being, three Persons: one “what” and three “whos.” Lewis's dimension picture helps. In a flat world, a square is just a square. In three dimensions, six squares can make one cube without stopping being squares. A God at a higher level of reality could combine persons in a way that looks impossible from our level.",
        t: "Try explaining a cube to someone who has only ever lived in two dimensions.",
        c: "Jewish and Muslim thinkers argue the Trinity compromises God's oneness, and philosophers still debate whether it's coherent.",
      },
      {
        k: "Why would God want us to become like him?",
        a: "Lewis's answer is love. God's own life is love shared between Father, Son and Spirit, like a dance, and the point of creation is to invite others into it. A loving parent doesn't just want obedient children; they want children who share their life and joy. God wants sons and daughters, not just well-behaved creatures.",
        t: "Would you rather your kids simply obey you, or share your life with you?",
        c: "Some find this picture beautiful but say it describes a hope rather than giving a reason to believe it.",
      },
      {
        k: "This is too abstract for me",
        a: "Lewis would say that's fine. He called this the most technical part of the book and said you don't need to understand the Trinity to be a Christian. The practical point is simple: Christianity isn't about becoming a slightly nicer version of yourself. It's about being brought into a new kind of life, the way a statue might come alive.",
        t: "What would it mean for you to have a new kind of life rather than a better version of your old one?",
        c: "Critics say abstract doctrines can cover for a lack of evidence.",
      },
    ],
  },
  {
    p: 5,
    t: "Hatch or go bad",
    q: "Can you keep your life mostly as it is and add some Christianity on top, like paying a tax and keeping the rest of your income?",
    o: [
      ["Yes, that's how most people do it", "Lewis agrees it's what most people try. He thinks it's the hardest way of all."],
      ["No, it asks for everything", "That's Lewis's reading: not some of your time and money, but you."],
      ["It depends on the person", "Lewis would say the demand is the same for everyone; only the starting point differs."],
    ],
    s: "Most of us try to stay in charge and give a bit of our lives to being good, like paying a tax. Lewis says Christ asks for all of you, not to crush you but to make you new. We're like eggs: we can't stay ordinary decent eggs forever. We hatch or go bad.",
    l: [
      "The ordinary idea is to keep the natural self at the center, give some of our time and money to goodness, and keep the rest. It doesn't work. The natural self keeps demanding more, and we end up either giving up on goodness or being miserable trying.",
      "Christ's demand is different: give me all of you. Not to torment the natural self, but to put it to death and give you a new one. That's harder than what we usually try, and also easier.",
      "Lewis borrows an image from George MacDonald. Imagine yourself as a house God has come to rebuild. At first he fixes the drains and the leaks. Then he starts knocking the house about in ways that hurt. He's building a palace, and he means to live in it himself.",
    ],
    pic: "An egg turning into a bird is hard. An egg learning to fly while staying an egg is impossible. We can't stay ordinary, decent eggs forever: we either hatch or go bad.",
    ob: "Asking for “all of you” sounds like the total demand a cult makes.",
    re: "Lewis's answer is that the demand is to become more yourself, not less: the more we let God take over, the more truly ourselves we become.",
    c: "Christ doesn't want part of you made nicer; he wants all of you, to make you new, which is both harder and easier than what we usually try.",
    dep: [19],
    d: [
      {
        k: "Giving up everything sounds like a cult",
        a: "A cult wants your life for a leader's benefit. Lewis's claim is that God wants it for yours. His test is the result: the more people hand themselves to God, the more truly themselves they become, not less. Cults flatten personality; Lewis argues real saints are startlingly individual. Look at the people who have lived this most fully and see whether they seem erased.",
        t: "Think of the most genuinely Christian person you know. Do they seem less themselves, or more?",
        c: "Critics point out that some churches do behave in controlling ways, so the distinction has to be checked case by case.",
      },
      {
        k: "I'm fine just being a decent person",
        a: "Lewis's egg image is aimed right here. Decent is good, but it isn't a stable place to stay. Over time, without growth, people tend to harden: small resentments, compromises and self-protection pile up. He thinks we're either becoming more alive or slowly going bad. Staying exactly the same isn't one of the options.",
        t: "Compare yourself to ten years ago. Have you become more loving, or more guarded?",
        c: "Many people live stable, decent lives without religious transformation and don't recognize the decline Lewis describes.",
      },
      {
        k: "It sounds hard and miserable",
        a: "Lewis says it's both harder and easier. Harder because you give up control. Easier because you stop exhausting yourself defending a self that's never satisfied. His house image helps: God starts with the leaks you expected, then knocks down walls you didn't. It hurts because he's building a palace, not patching a cottage.",
        t: "Is the way you're living now actually easy, or just familiar?",
        c: "Skeptics answer that this reframes real costs as hidden benefits.",
      },
    ],
  },
  {
    p: 5,
    t: "Nice people or new people",
    q: "If Christianity is true, shouldn't Christians be obviously nicer than everyone else?",
    o: [
      ["Yes, that's the obvious test", "Lewis says it's the wrong comparison, and explains why."],
      ["No, it's more complicated than that", "Lewis agrees, and uses two characters to show why."],
      ["They aren't, so it's probably false", "Lewis takes this objection head on. See whether his answer satisfies you."],
    ],
    s: "Why aren't Christians always nicer than everyone else? Lewis says you're comparing the wrong things. Compare a grumpy Christian to who she'd be without her faith, not to a naturally cheerful neighbor. God isn't after nice people; he's after new people.",
    l: [
      "Lewis imagines two people. Miss Bates is a sour, nervous, bad-tempered Christian. Dick Firkin is a cheerful, easygoing unbeliever. Dick seems nicer. But the right questions are what Miss Bates would be like without her faith, and what Dick would be like with it. A good temperament is a gift; Dick didn't earn it.",
      "Niceness is a good gift of nature, but God isn't after nice people; he's after new people. And since Christ came for the sick rather than the healthy, you'd expect the church to hold more than its share of people who needed help.",
      "He ends the book by picturing these new people as the next step in the human story. You can already meet them occasionally, he says: unusually steady and glad, and not much concerned with drawing attention to themselves.",
    ],
    pic: "Don't compare one person with another. Compare each person with who they would have been.",
    ob: "Over two thousand years, a skeptic can fairly expect to see the difference in aggregate, and Christian history includes crusades, persecutions and abuse scandals.",
    re: "Defenders point to hospitals, the abolition of slavery and care for the poor. Critics point to the darker record. Lewis's own claim is about individual change, which is harder to measure.",
    c: "The right test of Christianity isn't whether Christians are nicer than others, but whether each person is better than they'd otherwise have been.",
    dep: [20],
    d: [
      {
        k: "I know Christians who are worse than atheists",
        a: "So did Lewis, and he says so openly. His point is that Christianity claims to change a person compared with who they'd otherwise be, not to rank them above everyone else. Someone who starts with a vicious temper and becomes merely difficult has changed a lot. A naturally easygoing person who never changes hasn't. And if Christ came for the sick, you'd expect churches to be full of people who needed help.",
        t: "Think of someone you know who became a Christian. Compare them to who they were before, not to you.",
        c: "Skeptics argue that if the change were real, it should show up clearly in large-scale comparisons.",
      },
      {
        k: "Church history is full of terrible things",
        a: "It is, and Christians should own it. Crusades, persecutions and abuse are real. Lewis would say they happened when Christians acted against Christ's teaching, not in line with it. The same history also includes hospitals, the abolition of slavery, care for the poor and schools for all. The question for this step is whether Christ changes the people who actually follow him, not everyone wearing the name.",
        t: "Is a teaching responsible for the people who disobey it?",
        c: "Critics argue that some abuses were directly justified by Christian teaching at the time, not just by disobedience.",
      },
      {
        k: "Why can't niceness be enough?",
        a: "Niceness is a gift, and a good one. But it's often temperament: good health, a happy childhood, easy circumstances. It can disappear when those things do. God wants something that doesn't depend on circumstances: a new self, grounded in him. Nice people can still be proud, self-satisfied and closed to God. New people are something else.",
        t: "If you lost your health, money or comfort, how much of your niceness would remain?",
        c: "Some argue there's nothing deeper than character, however it was formed.",
      },
    ],
  },
];

export const SUMMARY: string[] = [
  "Everyone appeals to a real standard of right and wrong, and nobody keeps it.",
  "That standard is an “ought” we didn't invent, which points to something like a mind behind the universe.",
  "That mind is good, and we've set ourselves against it, so we're in real trouble.",
  "Atheism, pantheism and dualism each fail to fit the facts; a good Creator whose world has gone wrong fits them.",
  "Jesus claimed to be that Creator come to the rescue, and his claim leaves no room for “just a good teacher.”",
  "His death and life offer a new kind of life that remakes people from the inside, if they hand themselves over.",
];

export const DEBATES: [string, string][] = [
  ["Morality without a lawgiver (steps 4 and 5)", "Many philosophers, believers and unbelievers alike, think objective morality is real. The dispute is whether it needs a mind behind it."],
  ["Evolution and conscience (step 2)", "If natural selection shaped our moral sense, does that undermine its claim to truth, or just explain how we came to see a truth that's there anyway?"],
  ["Suffering (steps 7 to 9)", "Free will answers much of the harm people cause. Natural suffering is harder, and Lewis gives it a separate book."],
  ["The history behind the trilemma (steps 10 and 11)", "The argument only works if the Gospels preserve what Jesus actually claimed. That's a historical question, and scholars divide on it."],
  ["Other faiths", "Beyond setting aside pantheism and dualism, Lewis spends little time on other religions. Much of the case for Christianity specifically rests on the trilemma."],
  ["What kind of argument it is", "Lewis offers a cumulative case rather than a proof: each step makes the next more reasonable without forcing it."],
];

export const READING: { label: string; items: string[] }[] = [
  { label: "More from Lewis", items: ["The Abolition of Man", "Miracles", "The Problem of Pain", "A Grief Observed"] },
  { label: "Defending the case", items: ["Victor Reppert, C. S. Lewis's Dangerous Idea", "Richard Bauckham, Jesus and the Eyewitnesses", "Timothy Keller, The Reason for God"] },
  { label: "Challenging it", items: ["John Beversluis, C. S. Lewis and the Search for Rational Religion", "Bart Ehrman, How Jesus Became God", "Erik Wielenberg, Robust Ethics", "J. L. Schellenberg, Divine Hiddenness and Human Reason"] },
];
