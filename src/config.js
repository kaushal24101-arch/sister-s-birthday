// ============================================================
//  EDIT EVERYTHING HERE. No other file needs to be touched.
// ============================================================
export const config = {
  sisterName: "Sis",
  nickname: "Drama Queen",
  fromName: "Your Broke Brother",
  age: 21,

  // 1. Fake loading screen (tone: ok | fail | warn)
  loadingLines: [
    { label: "Initializing Sister.exe", status: "OK", tone: "ok" },
    { label: "Scanning intelligence", status: "FAILED", tone: "fail" },
    { label: "Checking maturity", status: "NOT FOUND", tone: "fail" },
    { label: "Loading attitude module", status: "PREMIUM", tone: "warn" },
    { label: "Drama levels", status: "OVERLOADED", tone: "fail" },
    { label: "Birthday mode", status: "ACTIVATED", tone: "ok" },
  ],

  // 2. Reveal memes (CSS-made, no image links)
  heroMemes: [
    { emoji: "🤡", top: "ME: SURPRISE PARTY", bottom: "HER: WHERE'S MY GIFT" },
    { emoji: "📱", top: "SHE SAYS 5 MINUTES", bottom: "IT'S BEEN 2 HOURS" },
    { emoji: "🍕", top: "SHARING FOOD?", bottom: "NEVER HEARD OF HER" },
  ],

  // 3. Roast stats (value = counter, or text = word; bar = 0-100)
  stats: [
    { label: "Drama", value: 9999, suffix: "%", bar: 100, note: "Server crashed twice" },
    { label: "Attitude", text: "PREMIUM", bar: 96, note: "Subscription never expires" },
    { label: "Sharing food", value: 0, suffix: "%", bar: 0, note: "Bar not loading. It's actually 0." },
    { label: "Irritation", text: "PROFESSIONAL", bar: 100, note: "Certified, framed, on the wall" },
    { label: "Getting ready time", value: 120, suffix: " min", bar: 88, note: "Said '5 minutes'" },
    { label: "Mood swing speed", value: 240, suffix: " km/h", bar: 92, note: "No seatbelt can help" },
  ],

  // 4. Awards
  awards: [
    { title: "Best Actress in a Drama Nobody Asked For", emoji: "🎭" },
    { title: "Olympic Gold in Stealing My Charger", emoji: "🔌" },
    { title: "Lifetime Achievement: Eating My Snacks", emoji: "🍫" },
    { title: "Most Likely to Say 'I'm Fine' While Not Fine", emoji: "😤" },
    { title: "World Champion of 'Mom, He Started It'", emoji: "📢" },
    { title: "Hall of Fame: 100 Selfies, Posts 1", emoji: "🤳" },
  ],
  awardWinner: "YOU (unopposed, obviously)",

  // 5. Gallery. Permanent photos: put files in /public/photos and list here:
  //    { src: "/photos/me-and-sis.jpg", caption: "Exhibit A" }
  photos: [],
  captionPool: [
    "Exhibit A: the face of someone who 'doesn't take selfies'",
    "Caught in 4K, no filter, no mercy",
    "Loading personality... please wait",
    "This photo was legally required to be destroyed",
    "Mom, I can explain",
    "Seen by the whole family group chat",
    "The 'I'm not hungry' look, 2 seconds before stealing my fries",
    "Evidence. Submitted to the court of siblings",
  ],

  // 6. Meme buttons
  memeButtons: [
    { label: "Roast me", emoji: "🔥", lines: [
      "You're proof that Wi-Fi isn't the only thing that drops signal",
      "Your drama has its own zip code",
      "You'd lose an argument with a mirror and still say you won",
      "Main character energy, side character budget",
      "Your attitude has better reach than my Wi-Fi" ] },
    { label: "Sister logic", emoji: "🧠", lines: [
      "'I'm not angry.' (Angry in 4 languages)",
      "'It's mine now.' - about my hoodie, again",
      "'I'll be ready in 5 minutes.' (Sunrise approaches)",
      "'I'm not hungry.' *eats half your plate*",
      "'Don't tell Mom.' *tells Mom first*" ] },
    { label: "Emergency snack", emoji: "🍕", lines: [
      "Snack detected. Sharing denied.",
      "Error 404: Generosity not found",
      "She heard a wrapper from 3 rooms away",
      "Fridge opens. Sister appears. Nobody knows how.",
      "'Just one bite.' Bite size: entire plate" ] },
    { label: "Mom is calling", emoji: "📞", lines: [
      "Quick, act innocent!",
      "Whose fault? Definitely mine, apparently",
      "Mom: 'Who started it?' Both: 'HIM/HER.'",
      "Plot twist: she took your side. Just kidding.",
      "Mom's tone just went full government name" ] },
    { label: "Say sorry", emoji: "🙏", lines: [
      "Sorry? Never heard of her.",
      "She apologised once. We celebrated. It was 2014.",
      "Loading apology... 0%... stuck... forever",
      "'Sorry' costs Rs 500 now. UPI accepted.",
      "Apology rejected. Try again with chocolate." ] },
    { label: "Brother tax", emoji: "💰", lines: [
      "Pay up. I remember every snack you stole.",
      "Sibling tax rate: 100%, no refund",
      "Please deposit gift, hug, and one fry",
      "My wallet: 🦗🦗🦗 Her wallet: 'it's for emergencies'",
      "Invoice sent. Due date: yesterday." ] },
  ],

  // 7. Fake gift box
  giftFake: {
    big: "BRO IS BROKE",
    lines: ["Inside this box: 1 empty wallet, 2 moths, 3 unpaid promises.", "Budget status: NOT FOUND."],
    button: "Wait... that's it?!",
  },
  giftReal: {
    big: "THE REAL GIFT",
    lines: [
      "Jokes aside, you're the one gift I never had to buy: a sister.",
      "Free, lifetime warranty, no returns accepted.",
      "(Real present coming soon. Pinky promise. Okay, maybe dinner.)",
    ],
  },

  // 8. Heartfelt letter
  letterTitle: "A message from your brother",
  letter: [
    "Okay. Serious mode on. Put the phone down for 60 seconds, I mean it.",
    "I roast you every day because that's the only language I'm fluent in. The truth is, you've been my first friend, my first fight and my forever teammate.",
    "You've covered for me, laughed with me, annoyed me, and somehow made every boring day more fun. I'd never say this out loud, so please enjoy this very expensive screenshot.",
    "No matter how big you grow or how far you go, I'm always your first call, your loudest cheerleader, and your human backup charger.",
    "I hope this year gives you every good thing you deserve and a few you don't, like my leftover pizza.",
  ],
  letterSignoff: "Love you, brat. Happy birthday. ❤️",

  // 9. Finale
  finaleButton: "DO NOT PRESS THIS",
  finaleTitle: "HAPPY BIRTHDAY",
  finaleSub: "Best sister in the world. (Yes, I said it. Screenshot it, I'll deny it.)",
};
