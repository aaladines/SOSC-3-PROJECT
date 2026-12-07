// Practice content: audit, sorter, quiz, tips. Edit text here.

// Checklist items for the everyday gender/sexism self-audit
const AUDIT = [
  "A male relative is excused from washing dishes because “pang-babae ’yan” or “pagod siya.”",
  "A woman in power is called mataray or “emotional,” while a man acting the same way is “strict” or “a strong leader.”",
  "Someone said “Sayang siya” on learning someone is gay or lesbian.",
  "In a group project, women are assigned notes, slides, and schedules while men take the “technical” or presenter roles.",
  "A woman who was harassed got asked “Ano ba kasi suot niya?” or “Bakit siya nag-inuman?”",
  "A boy was told “Wag kang umiyak, para kang bakla/babae.”",
  "A married woman without kids is constantly pressured about when she’ll give her parents apo.",
  "A catcall or vulgar joke in a group chat was brushed off with “Chill ka lang, masyado kang KJ/pikon.”"
];

// Score tiers based on how many audit items are checked
const AUDIT_RESULTS = [
  {
    upTo: 2,
    text: "Either you live in a remarkably progressive bubble, or heteronormativity is working so smoothly it’s still invisible. Try watching your next family gathering or Facebook feed with fresh eyes."
  },
  {
    upTo: 5,
    text: "You’re noticing the everyday friction. These aren’t isolated “bad manners.” They’re Sylvia Walby’s patriarchal structures operating across household, culture, and peer groups."
  },
  {
    upTo: 8,
    text: "You’ve got a sharp sociological radar. Every item here enforces either binary gender roles (heteronormativity) or male dominance (patriarchy)."
  }
];

// Statements for sorting into benevolent or hostile sexism
const SORTER = [
  {
    text: "Girls are naturally more nurturing and patient, so they make better secretaries and HR staff than software architects.",
    answer: "benevolent",
    why: "It sounds like a compliment, but it boxes women into lower-paying support roles and steers them away from technical leadership."
  },
  {
    text: "She only got promoted because she flirted with the boss.",
    answer: "hostile",
    why: "It attacks her competence and frames female success as illegitimate manipulation."
  },
  {
    text: "I won’t assign you to the fieldwork team in the province. It’s too dangerous and exhausting for a lady.",
    answer: "benevolent",
    why: "Framed as protection, it denies her career-building experience and the chance to decide for herself."
  },
  {
    text: "If a woman dresses like that in public, she shouldn’t complain when guys stare or whistle.",
    answer: "hostile",
    why: "It excuses harassment and punishes women who don’t follow conservative dress codes. It’s also victim-blaming."
  },
  {
    text: "Behind every successful man is a selfless woman sacrificing her own career for the family.",
    answer: "benevolent",
    why: "It puts self-sacrifice on a pedestal and treats female subordination as a noble duty."
  }
];

// Multiple-choice questions on key concepts and laws
const QUIZ = [
  {
    question: "A gay couple is praised by relatives because they’re quiet, monogamous, dress conservatively, and never talk about LGBTQ+ rights, while flamboyant queer people get mocked. Which concept fits best?",
    options: [
      "Compulsory heterosexuality",
      "Homonormativity",
      "Hegemonic masculinity"
    ],
    answer: 1,
    explanation: "Duggan’s homonormativity: conditional acceptance for queer people who assimilate into heterosexual norms without disrupting the status quo."
  },
  {
    question: "According to Kate Manne, what separates sexism from misogyny?",
    options: [
      "Sexism is individual prejudice; misogyny is only physical violence",
      "Sexism is the ideology that justifies male dominance; misogyny polices and punishes women who challenge it",
      "Sexism applies to everyone equally; misogyny only happens online"
    ],
    answer: 1,
    explanation: "Sexism is the justification (“men are natural leaders”). Misogyny is the enforcement (silencing women who run for office)."
  },
  {
    question: "A male student says he isn’t sexist because he respects women, yet he’s never interrupted in meetings, feels safe walking alone at midnight, and isn’t expected to do unpaid chores. Connell calls these unearned advantages:",
    options: [
      "The patriarchal dividend",
      "Benevolent sexism",
      "Biopolitics"
    ],
    answer: 0,
    explanation: "All men get these structural benefits just by living in a patriarchy, even those who personally oppose sexism."
  },
  {
    question: "In Gayle Rubin’s sex hierarchy, which pairing sits inside the Charmed Circle of “good sex”?",
    options: [
      "Unmarried, monogamous, heterosexual",
      "Married, heterosexual, monogamous, reproductive",
      "Married, same-sex, monogamous"
    ],
    answer: 1,
    explanation: "Rubin showed society ranking married, reproductive, heterosexual sex at the top and stigmatizing everything else."
  },
  {
    question: "Which law penalizes catcalling, wolf-whistling, and gender-based online harassment in streets, campuses, and public spaces?",
    options: [
      "RA 9262 (Anti-VAWC Act)",
      "RA 7877 (Anti-Sexual Harassment Act)",
      "RA 11313 (Safe Spaces Act)"
    ],
    answer: 2,
    explanation: "RA 7877 covers authority figures at work and school, and RA 9262 covers intimate and family relationships. RA 11313 covers streets, businesses, and online spaces."
  }
];

// Common essay/analysis pitfalls and how to avoid them
const TIPS = [
  {
    title: "Mixing up sexism and misogyny",
    trap: "Writing that misogyny is “just extreme sexism” or “hating all women.”",
    fix: "Use Manne. Sexism is the belief (“women are too emotional for tech”). Misogyny is the hostile reaction when a woman breaks that rule (trolling a female tech lead until she quits)."
  },
  {
    title: "Thinking patriarchy means “all men are evil”",
    trap: "Treating patriarchy as a personal attack on individual guys.",
    fix: "Patriarchy is a structure, not a personality trait. Men are also hurt by hegemonic masculinity (shamed for crying or taking paternity leave) even as they collect the patriarchal dividend."
  },
  {
    title: "Forgetting benevolent sexism exists",
    trap: "Only hunting for slurs and violence when analyzing a text or ad.",
    fix: "Watch for “protective” stereotypes. An ad praising moms as superheroes who do all the housework effortlessly is textbook benevolent sexism: it romanticizes unpaid labor."
  },
  {
    title: "Assuming the Philippines was always patriarchal",
    trap: "Calling traditional gender roles pure “original Filipino culture.”",
    fix: "Bring up the pre-colonial babaylan. Egalitarian gender dynamics before Spanish colonization show that patriarchy is socially constructed, and changeable."
  }
];