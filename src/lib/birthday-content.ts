import heroImage from "@/assets/birthday-hero.jpg";
import memory1 from "@/assets/memory-1.jpeg";
import memory2 from "@/assets/memory-2.jpeg";
import memory3 from "@/assets/memory-3.jpeg";
import memory4 from "@/assets/memory-4.jpeg";
import memory5 from "@/assets/memory-5.jpeg";

// All personal words and photos live here.
// To add a photo: put it in src/assets, import it at the top, and set `image` on a memory, e.g.
//   import firstDate from "@/assets/first-date.jpg";
//   { image: firstDate, caption: "...", alt: "..." }
// Memories without an `image` show a soft placeholder frame.

// `position` picks which part of the photo stays visible in the portrait frame (CSS object-position).
export type Memory = { image?: string; position?: string; caption: string; alt: string; date?: string };

export const birthday = {
  name: "Hafsa",
  nickname: "Fatto",
  age: 22,
  yearsTogether: "5.5",
  heroImage, // Background photo at the top of the page. Swap the import above to use your own.

  memories: [
    { image: memory1, position: "50% 65%", caption: "Your hand in mine. Exactly where it belongs.", alt: "Our hands held together, your ring shining" },
    { image: memory2, position: "50% 62%", caption: "Silly faces, real love. My favourite kind of us.", alt: "A silly selfie of us at night" },
    { image: memory3, position: "50% 92%", caption: "Midnight calls, sleepy voices, and never wanting to hang up.", alt: "You smiling on a late-night video call" },
    { image: memory4, position: "50% 72%", caption: "That smile. Still my weakness, every single time.", alt: "You smiling, resting on my shoulder" },
    { image: memory5, position: "52% 45%", caption: "Our story so far, and the best pages are still ahead.", alt: "A selfie of us together at night" },
  ] as Memory[],

  qualities: [
    { symbol: "♡", title: "The Way You Love", text: "Gently, fully, without holding back. You love like it's the most natural thing in the world." },
    { symbol: "✦", title: "My Safe Place", text: "When everything feels heavy, one word from you makes it lighter. You never let me face anything alone." },
    { symbol: "❀", title: "Your Soft Heart", text: "You give so much and ask for so little. I see it, every bit of it, and I'm grateful for it every day." },
    { symbol: "☾", title: "Your Loyalty", text: "A December girl through and through: steady, true, and fiercely devoted to the people you love." },
    { symbol: "✿", title: "My Best Friend", text: "My first call for good news, my comfort on bad days, and my favourite person to be silly with." },
    { symbol: "✧", title: "Simply Perfect", text: "Somehow you're good at everything, and yes, you know exactly what I'm hinting at. 🤭" },
  ],

  promises: [
    "To choose you, every single day, no matter what the day brings.",
    "To hold your hand through the storms and dance with you through the sunshine.",
    "To work, wait, and fight for us until I can finally call you my wife, Insha Allah.",
    "To love you out loud, in ways texts and calls could never fully carry.",
    "To spend every one of your birthdays beside you, as your husband.",
  ],

  // Edit the `when` labels to your real dates if you like.
  journey: [
    { when: "The beginning", title: "Two kids, one feeling", text: "Before either of us had words for it, my heart had already decided it was you." },
    { when: "Year one", title: "Becoming us", text: "Texts turned into calls, calls turned into hours, and you turned into my favourite habit." },
    { when: "The dates", title: "Little worlds of our own", text: "Every date with you felt like stepping into a world built for just the two of us." },
    { when: "Through it all", title: "Choosing each other", text: "Good days, hard days, distance and doubts. We kept choosing us, again and again." },
    { when: "Today", title: "Your 22nd, our 5.5 years", text: "Still falling, still grateful, still completely and only yours." },
    { when: "Insha Allah, soon", title: "Forever, officially", text: "The day I finally get to call you my wife. The chapter I've been praying for." },
  ],

  wishes: [
    "Peace in your heart", "Barakah in every step", "Health that never fails you", "Dreams that come true",
    "Laughter that hurts your cheeks", "Duas answered", "Success you're proud of", "Calm on hard days",
    "Friends who stay", "Strength when you need it", "Endless khii khii", "Confidence in your beauty",
    "Rest when you're tired", "Little joys every day", "A family that's yours", "Rizq that overflows",
    "Adventures with me", "Late-night talks", "Your favourite foods", "Sunsets worth stopping for",
    "A love that feels safe", "Me, beside you, always",
  ],

  openWhen: [
    { when: "you miss me", note: "Close your eyes and remember my voice saying your name. I'm thinking about you right now, I promise. I always am." },
    { when: "you're sad", note: "Whatever it is, it won't last, but I will. Call me. Let me hold the heavy part for a while. You never have to carry it alone." },
    { when: "you can't sleep", note: "Picture us years from now, half asleep, arguing about who turns off the light. That's our future, and it's so worth the wait." },
    { when: "you doubt yourself", note: "You are kind, brilliant, beautiful, and so much stronger than you think. I've watched you for 5.5 years. Trust me on this one." },
    { when: "you're angry at me", note: "I'm sorry, and I mean it. I'd rather be close to you than right. Come back to me, my Fatto. ♡" },
    { when: "you need a smile", note: "Just imagine my face when you laugh at my terrible jokes. Yes, that face. You make me that happy." },
  ],

  gifts: [
    { label: "Open me first", icon: "♡", title: "Just a preview", message: "Everything you've felt from me so far is just the beginning. Wait until you see how I love you when you're finally mine, Insha Allah." },
    { label: "A little secret", icon: "✉", title: "Since forever", message: "You've had my heart since before I even knew what to call this feeling. Nobody else was ever in the running." },
    { label: "A confession", icon: "☾", title: "Only you", message: "I don't picture a future. I picture you, and the future just happens around us. There's no version of my life without you in it." },
    { label: "Just between us", icon: "✧", title: "Our little secret 🤭", message: "Some memories are ours alone. You know which ones I'm smiling about right now. Talented, my girl. Very talented. 😝" },
  ],

  letter: [
    "My sweetest Fatto,",
    "Twenty-two years ago today, the world got a little brighter, and I'm the luckiest person alive because that light found its way to me. Happy birthday, my love. May Allah fill this year of yours with peace, joy, good health, and every dream you've been quietly holding.",
    "I've loved you for so long that I can't remember who I was before you. You're my comfort, my laughter, my best friend, and the girl I want beside me for the rest of my life. Nobody has ever made me feel the way you do, and nobody ever will.",
    "Thank you for the way you love me. For your patience, your kindness, and the way you show up for me even when I'm hard to show up for. You make me feel chosen, every single day, and I don't ever want to take that for granted.",
    "If you think you know how much I love you, my darling, you've only seen the surface. There's so much more I'm saving for the life we'll build together: the quiet mornings, the silly arguments, the late nights, the forever. Insha Allah, you'll feel every bit of it.",
    "Five and a half years of us, and I'm still falling. Whatever it takes to make you my wife, I'm ready for it. Every wait, every challenge, every step. You are worth all of it, and so much more.",
    "My heart only knows one name, and it's yours. I can't imagine a single tomorrow that doesn't have you in it, and I don't ever want to.",
    "So here's my birthday wish for you: may this be the last birthday we celebrate apart, and may every one after this find us side by side, as husband and wife, laughing at how far we've come.",
    "I love you more than words, more than time, more than anything. ❤️",
    "Always and only yours,\nYour future husband ♡",
  ],

  finalMessage:
    "Twenty-two years of you, five and a half years of us, and a whole lifetime still to go. Thank you for being my everything, Fatto. I love you, today and every day after. ❤️",

  musicSrc: "", // Optional: URL or path to a song. When set, a play button appears.
};
