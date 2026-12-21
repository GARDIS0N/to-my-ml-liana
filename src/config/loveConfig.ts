/**
 * ============================================================================
 *  OUR STORY ❤️ — TO MY ML, LIANA
 *  Verified relationship data, real photographs, and personal messages
 *  grounded exclusively in Gardison & Liana's real story.
 * ============================================================================
 */

export interface RealPhotoMemory {
  id: string;
  imageUrl: string;
  title: string;
  dateLabel: string;
  caption: string;
  quote: string;
  alt: string;
}

export interface TimelineMilestone {
  date: string;
  title: string;
  summary: string;
  quote: string;
  tag: string;
}

export interface LittleThingItem {
  number: string;
  title: string;
  subtitle: string;
  message: string;
  quote: string;
  icon:
    | 'heart'
    | 'stethoscope'
    | 'languages'
    | 'mappin'
    | 'alarm'
    | 'utensils'
    | 'sparkles'
    | 'laugh';
}

export interface DreamItem {
  title: string;
  subtitle: string;
  body: string;
  quote?: string;
}

export interface MoodMessage {
  id: string;
  label: string;
  heading: string;
  greeting: string;
  message: string[];
  closing: string;
}

export const loveConfig = {
  /**
   * Verified milestone: November 1, 2026 at 10:48 PM —
   * the night Gardison said "Let's give it a chance!", Liana said "Okay",
   * and "ml" was used for the very first time.
   */
  relationshipStartDate: '2026-11-01T22:48:00',

  /**
   * Official licensed soundtrack: "Love Somebody" by Rotimi
   */
  soundtrack: {
    title: 'Love Somebody',
    artist: 'Rotimi',
    videoId: 'U7Vl8ycfaYo',
    youtubeUrl: 'https://www.youtube.com/watch?v=U7Vl8ycfaYo',
    appleMusicUrl: 'https://music.apple.com/album/love-somebody-single/1539106037',
  },
};

const BASE = import.meta.env.BASE_URL;

export const realPhotographs: RealPhotoMemory[] = [
  {
    id: 'photo-1',
    imageUrl: `${BASE}photos/photo-1.jpg`,
    title: 'Walking Side by Side',
    dateLabel: 'December 5, 2026',
    caption:
      'A sunlit morning walk down the tree-lined road together right before the December break — your sweet shy smile and little peace sign behind my shoulder.',
    quote: '“So nice to see you ml 😍😘”',
    alt: 'Gardison and Liana walking together on a sunlit tree-lined road, Liana smiling with a peace sign',
  },
  {
    id: 'photo-2',
    imageUrl: `${BASE}photos/photo-2.jpg`,
    title: 'Pure Joy With My ML',
    dateLabel: 'December 5, 2026',
    caption:
      'Zero pretence, just us being ourselves and laughing in the morning sun. Moments like this are why life feels lighter whenever you are next to me.',
    quote: '“Hakuna kitu mzuri kama kupendwa na mtu unampenda 🥰”',
    alt: 'Gardison and Liana smiling and laughing closely together on a sunny tree-lined road',
  },
  {
    id: 'photo-3',
    imageUrl: `${BASE}photos/photo-3.jpg`,
    title: 'My Gorgeous Liana',
    dateLabel: 'December 5, 2026',
    caption:
      'One of my favorite candid shots of you — effortlessly beautiful in the sunlight, just being the girl my heart noticed from day one.',
    quote: '“My beautiful wife! 🥰 Thou lookest divine 🥰❤️”',
    alt: 'Candid portrait of Liana walking on a sunny paved path in a white top and blue jeans',
  },
];

export const journeyTimeline: TimelineMilestone[] = [
  {
    date: 'October 17–18, 2026',
    title: 'The First "Heey!" & "Friends Like Friends"',
    tag: 'The Spark',
    summary:
      'Right after Freshers’ Night, I sent that first "Heey! 😊". We officially introduced ourselves — "Am liana" and "I’m Gardison" — laughed about the missed calls, and I couldn’t even hide it: "You gorgeous though!" and "Tbh I like you!". You played it cool with "Friends like friends..." and I smiled and said "Sawa!"',
    quote: '“Tbh I like you! 😊” — “Let’s be friends... Friends like friends...”',
  },
  {
    date: 'November 1, 2026',
    title: '"Let’s Give It a Chance" & Field Jamo',
    tag: 'Our Beginning',
    summary:
      'Late Sunday night, I told you we were low-key starting to like each other and asked to give us a chance — and you said "Okay". We discovered we’re both in the medical field (Perioperative Theatre Tech & Medical Lab Science — "tuko field jamo!"), and at 11:33 PM I called you "ml" for the very first time.',
    quote: '“Anyways goodnight ml 😍” — “Like wise 💕”',
  },
  {
    date: 'November 5, 2026',
    title: 'The First "My Love" & "Love You Too"',
    tag: 'Firsts',
    summary:
      'At 10:00 PM you texted "My love" out of nowhere and honestly made my whole night. Before bed I reminded you that someone loves you, and you replied "Love you 😘 too 💕" with your signature "sweet pillows 💕".',
    quote: '“Umeniita my love nikaskia vizuri! 🥰😊”',
  },
  {
    date: 'November 7, 2026',
    title: 'Meeting at Mukuyu Kwa Tuktuk',
    tag: 'First Date',
    summary:
      'It was a chilly afternoon and you said "Kuja tu Mukuyu my love." We met right by the Mukuyu market tuktuk stage — our spot. The very moment you got back to your place, you texted "Adh nshaanza kukumiss."',
    quote: '“Nmefika poa... Adh nshaanza kukumiss”',
  },
  {
    date: 'November 8, 2026',
    title: 'Falling Deeper & Your First Review of Jifuno',
    tag: 'Real Talk',
    summary:
      'We got honest about how serious we were about each other. Later that night, I showed you Jifuno — the app that kept me up late — and even though you joked "unajua venye wakenya tunaogopa kuguza links", you checked it out and gave me my very first review.',
    quote: '“I should appreciate your work my love 💕”',
  },
  {
    date: 'November 13, 2026',
    title: 'The Freshers’ Night Confession',
    tag: 'Plot Twist',
    summary:
      'I finally confessed my little Freshers’ Night mission — how I asked to see your phone just so I could save my number and call myself. Then you laughed and dropped the plot twist: "Bytha hio day I noticed it!"',
    quote: '“My heart noticed you long before we officially became a thing. ❤️😘”',
  },
  {
    date: 'November 15–16, 2026',
    title: 'Singing in Kikuyu & Learning "Chamyet"',
    tag: 'Our Languages',
    summary:
      'After an unforgettable weekend together, you surprised me by calling me "Chamyet 🌹" in Kalenjin — and we made a deal: you’d learn Kikale, and I’d learn Kikuyu so I could understand every song you sang for me.',
    quote: '“Ntajua kikale na ww utajua Kikuyu”',
  },
  {
    date: 'November 22–24, 2026',
    title: 'Exam Prayers, "Achimin" & the 5:31 AM Alarm',
    tag: 'Showing Up',
    summary:
      'Before your exams began, I left a midnight prayer for you to wake up to. At 4:24 AM you replied "Chamyat... Achimin, now and forever 💕💝" — and the very next morning you kept your word and woke me up at 5:31 AM to revise for my CAT.',
    quote: '“Achamin akinye — you’re everything I could ever ask for.”',
  },
  {
    date: 'December 5–6, 2026',
    title: 'Sunlit Walks & Our Favorite Photographs',
    tag: 'Forever Frames',
    summary:
      'Before heading home for the December holiday, we walked down that sunlit tree-lined road and captured the photos on this very page. The next night, missing each other already, we agreed there is nothing better than being loved by the one you love.',
    quote: '“Kupendwa lazimaaa... love is a beautiful thing ukipata someone who loves and values you.”',
  },
  {
    date: 'December 11–21, 2026',
    title: 'Surviving Exams & Counting Down to January',
    tag: 'Next Chapter',
    summary:
      'From cheering "Go! Go! My love 💕" through tough exam papers, to laughing over Jamhuri Day vs. Mashujaa Day, to missing each other over the holiday — every day apart only makes me more excited for January and the whole year ahead with you.',
    quote: '“Najua next year will be a very amazing year! I can’t wait to spend next year with you! 🥰”',
  },
];

export const littleThings: LittleThingItem[] = [
  {
    number: '01',
    title: 'Our Nickname: "ML"',
    subtitle: 'Two letters, one heart',
    message:
      'From the very first night I typed "goodnight ml 😍" on November 1st, "ML" became ours. Every time you call me "my love" or "ml", my whole mood instantly lights up.',
    quote: '“Umeniita my love nikaskia vizuri! 🥰😊”',
    icon: 'heart',
  },
  {
    number: '02',
    title: 'Tuko Field Jamo',
    subtitle: 'Theatre Tech × Med Lab Science',
    message:
      'You assisting in the operating theatre ("leta makasi, nisaidie cotton 😂") and me running tests in the lab — two future healthcare pros cheering each other through CATs, practicals, and late-night revisions.',
    quote: '“So tuko field jamo! 😊”',
    icon: 'stethoscope',
  },
  {
    number: '03',
    title: 'Kikale Meets Kikuyu',
    subtitle: 'Chamyet & sweet melodies',
    message:
      'Seeing you secretly learn Kalenjin just to call me "Chamyet" and tell me "Achimin, now and forever" melted me completely. And listening to you sing in Kikuyu is still one of my favorite sounds.',
    quote: '“Achamin akinye! 🥰”',
    icon: 'languages',
  },
  {
    number: '04',
    title: 'Mukuyu Kwa Tuktuk',
    subtitle: 'Our signature meeting spot',
    message:
      'Whether it was a chilly afternoon or rushing back from Nairobi on Thika Road 11 minutes away, "apo kwa tuktuk" at Mukuyu became the spot where the best days began.',
    quote: '“Kuja tu Mukuyu my love”',
    icon: 'mappin',
  },
  {
    number: '05',
    title: '5:31 AM Wake-Up Calls',
    subtitle: 'My personal exam cheerleader',
    message:
      'When I overslept a CAT, you said "s heri ungeniambia nkuamshe" — and the next time, you negotiated my 6 AM alarm down to 5:30 AM and actually woke me up right at 5:31 AM.',
    quote: '“I’ll keep time my love”',
    icon: 'alarm',
  },
  {
    number: '06',
    title: 'Ugali, Githeri & "Adh Nshapanda Nduthi"',
    subtitle: 'Comrade chef banter',
    message:
      'You eating supper early before hotel food runs out, me cooking ugali and mboga at 10 PM, and you jokingly saying "On my way 🙂 adh nshapanda nduthi" whenever I said "kuja tukule ml."',
    quote: '“Wow beb na s n tamu 😋”',
    icon: 'utensils',
  },
  {
    number: '07',
    title: 'My First Jifuno Reviewer',
    subtitle: 'Supporting my late-night dreams',
    message:
      'You joked that Kenyans are scared of clicking links — yet you trusted me, explored Jifuno, and gave me my very first review. Having someone who genuinely celebrates my work means everything.',
    quote: '“I should appreciate your work my love 💕”',
    icon: 'sparkles',
  },
  {
    number: '08',
    title: 'Jamhuri Day vs. Mashujaa Day 😂',
    subtitle: 'And keeping our streak alive',
    message:
      'I wished you "Happy Jamhuri Day!" on December 12th and you hit me right back with "Happy Mashujaa Day to you too 😘" — plus our playful streak battles and your "sweet pillows 💕" every night.',
    quote: '“Okay 👍 my love 💕 sitazima tena”',
    icon: 'laugh',
  },
];

export const ourDreams: DreamItem[] = [
  {
    title: 'Reuniting & Making the New Year Ours',
    subtitle: 'Counting down to January',
    body: 'Being apart over the December break only showed me how much brighter my days are when you’re close. I can’t wait for January — more walks, more laughs, more photos, and making the whole year ahead unforgettable.',
    quote: '“Najua next year will be a very amazing year! I can’t wait to spend next year with you! 🥰”',
  },
  {
    title: 'Prospering Together in Our Careers',
    subtitle: 'Two medical minds, one team',
    body: 'Watching you work hard in Perioperative Theatre Technology inspires me every day. From late-night library grinds to graduation and beyond, I want to keep praying for you, pushing you, and watching both of us win.',
    quote: '“All I wish is us two prospering.”',
  },
  {
    title: 'Simple Sundays, Cooking & Church Together',
    subtitle: 'The everyday magic',
    body: 'Buying waruu in Mukuyu to cook mashed potatoes and beef together, making githeri, keeping chai warm kwa thermos, going to church together on Sundays, and never getting bored even when we’re just scrolling reels side by side.',
    quote: '“Acha niwekee kwa thermos isipoe 😊”',
  },
  {
    title: 'A Love Built on Respect, Honesty & Loyalty',
    subtitle: 'What we promised each other',
    body: 'Early on, we were real about our deal-breakers: no disrespect, no cheating, no silence where communication belongs. I promise to keep choosing honesty, patience, faithfulness, and making you feel valued every single day.',
    quote: '“I love you and I’m serious about you, and you can trust me. 💯”',
  },
];

export const whenYouMissMeMessages: MoodMessage[] = [
  {
    id: 'miss-me',
    label: 'When you miss me.',
    heading: 'Adh hata mimi nmekumiss sana, ML',
    greeting: 'Hey my love,',
    message: [
      'If you’re tapping this right now, trust me — you’re already on my mind too. Whether we’re miles apart over the holidays or just in different hostels, missing you only reminds me how deeply you belong in my life.',
      'Hold on just a little longer, ml. Remember I’m always one phone call away — ukinimiss unireverse tu! Until I can pull you into a real hug again, know my heart is right there with you.',
    ],
    closing: 'Always missing you more, Gardison (your ML) ❤️',
  },
  {
    id: 'sad',
    label: "When you're overwhelmed.",
    heading: 'Itakua tu sawa, my princess',
    greeting: 'My sweet Liana,',
    message: [
      'Whenever school, life, or anything else feels heavy, please don’t carry it alone. You don’t have to pretend everything is fine with me. Talk to me, lean on me, or just let me sit quietly with you until the storm passes.',
      'I pray peace over your heart and strength over your mind today. May today be kinder to you than yesterday, and never forget that you have someone who genuinely cares about you.',
    ],
    closing: 'Holding your heart gently, your ML ❤️',
  },
  {
    id: 'reassurance',
    label: 'When you need reassurance.',
    heading: 'My heart chose you from day one',
    greeting: 'Listen closely, my ML,',
    message: [
      'Remember when you asked me why I chose you and not other girls? From Freshers’ Night to today, there has never been any doubt in my mind. You are my priority, my number one, and someone I am truly serious about.',
      'You never have to question where you stand with me. I’m here for the real thing — loyal, honest, and falling for you more and more every day.',
    ],
    closing: 'Achamin akinye — yours without doubt, ML ❤️',
  },
  {
    id: 'smile',
    label: 'When you want to smile.',
    heading: 'A quick reminder for my favorite person',
    greeting: 'Hi gorgeous Liana 🥰',
    message: [
      'Just in case you forgot today: thou lookest divine! Somewhere right now, your boy is smiling just thinking about your laugh, your "Happy Mashujaa Day" on Jamhuri Day, and how you noticed my sneaky Freshers’ Night number trick all along.',
      'Go ahead and smile for me right now — yes, that exact smile from our December 5th photos. Sweet pillows tonight, my love. ❤️',
    ],
    closing: 'Forever your biggest fan, Gardison ✨',
  },
];

export const surpriseLoveNotes: string[] = [
  'Hakuna kitu mzuri kama kupendwa na mtu unampenda, ML. 🥰❤️',
  'Achamin akinye, Liana — now and forever. 🌹',
  'My heart noticed you at Freshers’ Night long before we officially became a thing. ❤️',
  'Umeniita "my love" nikaskia vizuri sana — and you still have that exact effect on me.',
  'My beautiful wife! Thou lookest divine. 🥰',
  'All I wish for is the two of us prospering together, ML. 💯',
  'Remember I’m always one phone call away — ukinimiss unireverse tu! 😂❤️',
  'Sweet pillows tonight, my favorite person. Nakupenda sana. 🌹',
  'Even on the busiest days, thinking of you makes everything feel lighter.',
  'To me, you’ll always be my ML — loved, valued, and cherished every day. ❤️',
];
