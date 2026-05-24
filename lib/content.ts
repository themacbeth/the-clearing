export interface Room {
  id: string;
  title: string;
  sub: string;
  img: string;
}

export const ROOMS: Room[] = [
  {
    id: '01',
    title: 'The Main Corridor',
    sub: 'Morning Light',
    img: 'freepik__a-wide-angle-hallway-with-a-distant-far-offcenter-__11197.jpg',
  },
  {
    id: '02',
    title: 'The Dining Hall',
    sub: 'Table Set for Thirty',
    img: 'freepik__clubhouse-community-indoor-lobby__4528.jpg',
  },
  {
    id: '03',
    title: 'The Surrender Room',
    sub: 'Wooden Lockboxes',
    img: 'freepik__empty-room-small-niche-recess-with-cross-follow-th__48232.jpg',
  },
  {
    id: '04',
    title: 'Sleeping Quarters',
    sub: 'Beds 7 Through 14',
    img: 'freepik__empty-hallway-door-in-far-corner-slightly-open-dar__42280.jpg',
  },
  {
    id: '05',
    title: 'The Pool',
    sub: 'Reflection Space',
    img: 'freepik__community-indoor-swimming-pool__4549.jpg',
  },
  {
    id: '06',
    title: 'The Writing Room',
    sub: 'Letters Home',
    img: 'freepik__empty-room-small-niche-recess-with-cushioned-bench__48236.jpg',
  },
  {
    id: '07',
    title: 'The Garden',
    sub: 'Under the Grow Lights',
    img: 'creation_2524022435-Edit.jpg',
  },
  {
    id: '08',
    title: 'The Listening Room',
    sub: 'Two Chairs',
    img: 'freepik__empty-room-small-niche-recess-with-cushioned-bench__48238.jpg',
  },
  {
    id: '09',
    title: 'The Library',
    sub: 'Untitled Spines',
    img: 'freepik__empty-chapel-office-follow-the-rule-of-thirds-for-__54208.jpg',
  },
  {
    id: '10',
    title: 'The Meditation Hall',
    sub: 'Cushions in a Circle',
    img: 'freepik__empty-chapel-office-follow-the-rule-of-thirds-for-__54207-Edit.jpg',
  },
  {
    id: '11',
    title: 'The Mail Room',
    sub: 'Outgoing Only',
    img: 'freepik__empty-narrow-hallway-niche-recess-follow-the-rule-__48253.jpg',
  },
  {
    id: '12',
    title: 'The Hallway Junction',
    sub: 'Community ← Quiet →',
    img: 'freepik__endless-maze-curved-hallway-with-bizarre-arrangeme__74223.jpg',
  },
  {
    id: '13',
    title: 'The Kitchen',
    sub: 'Daily Meals',
    img: 'freepik__clubhouse-community-indoor-fitness-room__4535.jpg',
  },
  {
    id: '14',
    title: 'The Nursery',
    sub: 'Family Living',
    img: 'freepik__empty-room-with-a-90s-console-zenith-tv-follow-the__11094.jpg',
  },
  {
    id: '15',
    title: 'The Infirmary',
    sub: 'Resident Care',
    img: 'freepik__a-twisted-wideangle-shot-captures-an-empty-room-wi__24606.jpg',
  },
  {
    id: '16',
    title: 'The Archive',
    sub: 'Personal Effects',
    img: 'freepik__empty-narrow-hallway-with-bizarre-arrangement-of-4__74233.jpg',
  },
  {
    id: '17',
    title: 'The Stairwell',
    sub: 'Lower Levels',
    img: 'freepik__a-wideangle-shot-captures-an-empty-curved-staircas__24611.jpg',
  },
  {
    id: '18',
    title: 'The Door Ajar',
    sub: 'Warm Light',
    img: 'freepik__empty-hallway-with-bizarre-arrangement-of-4-oversi__74236.jpg',
  },
  {
    id: '19',
    title: 'The Exit',
    sub: 'Always Open',
    img: 'freepik__empty-emergency-exit-stairwell-small-niche-recess-__48263.jpg',
  },
  {
    id: '20',
    title: 'The Opening',
    sub: 'Level 3',
    img: 'freepik__curved-hallway-few-primitive-inflatable-geometric-__85413.jpg',
  },
  { id: '21', title: 'The Courtyard', sub: 'Indoor Sky', img: 'creation_2526989470-Edit.jpg' },
  {
    id: '22',
    title: 'The Observation Room',
    sub: 'Adjustment Period',
    img: 'freepik__a-twisted-wideangle-shot-captures-an-empty-room-wi__71207.jpg',
  },
  {
    id: '23',
    title: 'Overnight Arrivals',
    sub: 'Your First Night',
    img: 'freepik__interior-of-a-small-white-clapboard-country-church__79244.jpg',
  },
  {
    id: '24',
    title: 'The Elevator',
    sub: 'All Levels',
    img: 'freepik__stairwell-with-odd-arrangement-of-4-oversized-prim__74248.jpg',
  },
];

export const REPLACEMENTS: [string, string][] = [
  ['Scrolling', 'Walking'],
  ['Group chats', 'The Circle'],
  ['Notifications', 'Silence'],
  ['Screen glow', 'Fluorescent warmth'],
  ['Likes', 'Letters home'],
  ['Algorithms', 'The halls decide'],
  ['Blue light', 'Warm light. Always warm.'],
];

export const SCHEDULE: [string, string][] = [
  ['06:00', 'Wake naturally. No alarms. The light comes on gently.'],
  ['07:00', 'Communal breakfast. The table is always set.'],
  ['08:30', 'Morning Walk through the halls. Every walk is different.'],
  ['10:00', 'The Writing Room opens. Letters home.'],
  ['12:00', 'Shared meal. Silence is welcome but not required.'],
  ['14:00', 'Garden tending under the grow lights.'],
  ['16:00', 'The Listening Room. A Guide sits with you.'],
  ['18:00', 'Evening meal together. The table seats everyone.'],
  ['20:00', 'Free hours. The library. The pool. The halls.'],
  ['22:00', 'Lights dim. The halls continue.'],
];

export const TESTIMONIALS: { text: string; tag: string }[] = [
  {
    text: 'I used to scroll for six hours a day. Now I walk the halls and I’ve never felt more present. The silence isn’t empty here. It’s full.',
    tag: 'Wanderer since Year 2',
  },
  {
    text: 'I tried every digital detox on the market. Lockbox cabins. Silent retreats. Dopamine fasts. They all had a check-out date. This doesn’t.',
    tag: 'Arrived Year 3',
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Is this a cult?',
    a: 'We get this question. We welcome it. A cult demands obedience to a single leader — we have no leader. A cult isolates you — we encourage letters home. We simply offer a place where the noise stops. That’s all this is.',
  },
  {
    q: 'What happens to my phone?',
    a: 'Your devices are lovingly stored in The Surrender Room upon Arrival. Wooden lockbox. Your name on the lid. Sealed. Most Wanderers stop missing them within 48 hours.',
  },
  {
    q: 'Who are you?',
    a: 'We are Reclaimers. We reclaimed our attention, our time, our presence. The Clearing is where we did it. There is no leader. There are Guides. There are Listeners. But The Clearing leads itself.',
  },
  {
    q: 'How much does it cost?',
    a: 'Nothing. Food, shelter, clothing, community — provided. Leave your wallet. You won’t need it.',
  },
  {
    q: 'Can I contact family?',
    a: 'We encourage handwritten letters. We mail them for you weekly. It’s more meaningful than a text, don’t you think?',
  },
  {
    q: 'What are The Openings?',
    a: 'Many long-term Wanderers report seeing them. The Guides consider them a natural part of the architecture. We encourage you not to research them before Arrival. Experience is more honest than expectation.',
  },
  {
    q: 'Can I leave?',
    a: 'Of course. The hallways always lead to an exit. Most Wanderers find they prefer to stay. That’s a choice, not a condition.',
  },
];

export const CTA_LABELS = [
  'What is your name?',
  'How long have you been searching?',
  'What are you leaving behind?',
  'Do you dream of hallways?',
];
