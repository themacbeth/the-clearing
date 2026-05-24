export type CategoryName =
  | 'reflection'
  | 'activity'
  | 'check-in'
  | 'room'
  | 'dining'
  | 'wander'
  | 'passage'
  | 'garden'
  | 'chapel'
  | 'observation';

export const POOLS: Record<CategoryName, string[]> = {
  reflection: [
    'freepik__empty-chapel-office-follow-the-rule-of-thirds-for-__54207-Edit.jpg',
    'freepik__empty-chapel-office-follow-the-rule-of-thirds-for-__54208.jpg',
    'freepik__a-wideangle-shot-captures-an-empty-indoor-church-t__10644.jpg',
    'freepik__a-wideangle-shot-captures-an-empty-indoor-religiou__10647.jpg',
    'freepik__interior-of-a-small-white-clapboard-country-church__79244.jpg',
    'freepik__interior-of-a-small-white-clapboard-country-church__79246.jpg',
  ],
  activity: [
    'freepik__clubhouse-community-indoor-fitness-room__4535.jpg',
    'freepik__clubhouse-community-indoor-fitness-room__4538.jpg',
    'freepik__clubhouse-community-indoor-squash-courts__4519.jpg',
    'freepik__clubhouse-indoor-gym__67970.jpg',
    'freepik__empty-fitness-equipment-follow-the-rule-of-thirds-__67981.jpg',
    'freepik__community-indoor-swimming-pool__4549.jpg',
  ],
  'check-in': [
    'freepik__clubhouse-community-indoor-lobby__4528.jpg',
    'freepik__a-small-white-clapboard-country-church-except-it-i__79242.jpg',
    'freepik__a-small-white-clapboard-country-church-except-it-i__79243.jpg',
    'creation_2523616128.jpg',
    'creation_2526998557.jpg',
  ],
  room: [
    'freepik__empty-room-small-niche-recess-with-cross-follow-th__48232.jpg',
    'freepik__empty-room-small-niche-recess-with-cushioned-bench__48236.jpg',
    'freepik__empty-room-small-niche-recess-with-cushioned-bench__48238.jpg',
    'freepik__empty-room-with-a-90s-console-zenith-tv-follow-the__11094.jpg',
    'freepik__a-twisted-wideangle-shot-captures-an-empty-room-wi__24606.jpg',
    'freepik__a-twisted-wideangle-shot-captures-an-empty-room-wi__71207.jpg',
    'freepik__a-twisted-wideangle-shot-captures-an-empty-room-wi__71211.jpg',
  ],
  dining: [
    'freepik__interior-of-a-small-white-clapboard-country-church__79247.jpg',
    'freepik__interior-of-a-small-white-clapboard-country-church__79248.jpg',
    'freepik__replace-tool-in-corner-img1-with-this-tool-img2__66466.jpg',
    'freepik__empty-narrow-hallway-niche-recess-follow-the-rule-__48253.jpg',
  ],
  wander: [
    'freepik__a-wide-angle-hallway-with-a-distant-far-offcenter-__11197.jpg',
    'freepik__endless-maze-curved-hallway-with-bizarre-arrangeme__74223.jpg',
    'freepik__endless-maze-hallway-with-bizarre-arrangement-of-4__74225.jpg',
    'freepik__endless-maze-hallway-with-bizarre-arrangement-of-4__74229.jpg',
    'freepik__curved-hallway-few-primitive-inflatable-geometric-__85413.jpg',
    'freepik__empty-endless-hallway-with-odd-arrangement-of-4-ov__74244.jpg',
    'freepik__empty-hallway-with-bizarre-arrangement-of-4-oversi__74236.jpg',
    'freepik__empty-hallway-with-bizarre-arrangement-of-4-oversi__74237.jpg',
  ],
  passage: [
    'freepik__a-wideangle-shot-captures-an-empty-curved-staircas__24611.jpg',
    'freepik__narrow-stairwell-with-odd-arrangement-of-4-primiti__48186.jpg',
    'freepik__staircase-with-odd-arrangement-of-4-primitive-geom__48180.jpg',
    'freepik__stairwell-with-odd-arrangement-of-4-oversized-prim__74248.jpg',
    'freepik__empty-fire-escape-stairwell-small-niche-recess-fol__4556.jpg',
    'freepik__empty-fire-escape-stairwell-small-niche-recess-fol__4557.jpg',
    'freepik__empty-fire-escape-stairwell-small-niche-recess-fol__4558.jpg',
  ],
  garden: [
    'creation_2524022435-Edit.jpg',
    'creation_2526989470-Edit.jpg',
    'freepik__a-wideangle-shot-captures-an-empty-greenhouse-draw__66462.jpg',
    'freepik__empty-emergency-exit-stairwell-small-niche-recess-__48263.jpg',
  ],
  chapel: [
    'freepik__a-small-white-clapboard-country-church-except-it-i__79242.jpg',
    'freepik__a-small-white-clapboard-country-church-except-it-i__79243.jpg',
    'freepik__a-wideangle-shot-captures-an-empty-indoor-church-t__10644.jpg',
    'freepik__a-wideangle-shot-captures-an-empty-indoor-religiou__10647.jpg',
    'freepik__empty-chapel-office-follow-the-rule-of-thirds-for-__54207-Edit.jpg',
    'freepik__empty-chapel-office-follow-the-rule-of-thirds-for-__54208.jpg',
  ],
  observation: [
    'freepik__empty-hallway-door-in-far-corner-slightly-open-dar__42280.jpg',
    'freepik__empty-narrow-hallway-with-bizarre-arrangement-of-4__74233.jpg',
    'freepik__empty-narrow-hallway-with-bizarre-arrangement-of-4__74234.jpg',
    'freepik__empty-staircase-toilet-in-the-far-corner-with-wind__97499.jpg',
    'freepik__empty-staircase-toilet-in-the-far-corner-with-wind__97503.jpg',
  ],
};

export interface Tier {
  name: string;
  sub: string;
  picks: number;
  categories: CategoryName[];
  consentText: string;
}

export const TIERS: Record<number, Tier> = {
  1: {
    name: 'The Seminar',
    sub: 'Choose one category, then select your image.',
    picks: 1,
    categories: ['reflection', 'activity'],
    consentText: 'You’ve chosen The Seminar. One room. One moment. Before you choose, read this.',
  },
  3: {
    name: 'The Weekend',
    sub: 'Three rooms. One from each category.',
    picks: 3,
    categories: ['room', 'activity', 'reflection'],
    consentText:
      'You’ve chosen The Weekend. Three rooms. Three days. Before you choose, read this.',
  },
  10: {
    name: 'The Month',
    sub: 'Walk the full path. Every Wanderer completes each step.',
    picks: 8,
    categories: [
      'room',
      'reflection',
      'reflection',
      'activity',
      'activity',
      'dining',
      'wander',
      'wander',
    ],
    consentText:
      'You’ve chosen The Month. Eight rooms. A complete path. Before you choose, read this.',
  },
};

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getRandomSet(category: CategoryName, count = 3): string[] {
  return shuffle(POOLS[category]).slice(0, count);
}
