export type JournalCategory = 'fortunes' | 'quests' | 'compliments';

export type CapsuleIconName =
  | 'moon'
  | 'star'
  | 'sun'
  | 'cloud-rain'
  | 'feather'
  | 'compass'
  | 'leaf'
  | 'coffee'
  | 'heart'
  | 'flower'
  | 'book'
  | 'footprints'
  | 'music'
  | 'droplets'
  | 'shell'
  | 'smile'
  | 'crown'
  | 'key'
  | 'flame'
  | 'sprout'
  | 'wind'
  | 'bell'
  | 'bird'
  | 'glasses'
  | 'umbrella'
  | 'pen'
  | 'gem'
  | 'gift';

export interface CapsuleItem {
  id: string;
  title: string;
  text: string;
  note: string;
  icon: CapsuleIconName;
}

export const FORTUNES: CapsuleItem[] = [
  {
    id: 'f-01',
    title: 'The Crooked Lily Pad',
    text: 'A slightly damp sock today means unusually good luck with snacks tomorrow.',
    note: 'Lucky omen: Two mismatched buttons',
    icon: 'droplets',
  },
  {
    id: 'f-02',
    title: 'Prophecy of the Polite Pigeon',
    text: 'A pigeon will stare at you respectfully this week. Do not blink first—it is a tie-breaker.',
    note: 'Lucky omen: A warm crumb',
    icon: 'bird',
  },
  {
    id: 'f-03',
    title: 'The Midnight Tea Leaf',
    text: 'Your next hot drink will reach the exact perfect sipping temperature the very moment you forget about it.',
    note: 'Lucky omen: Ceramic mug',
    icon: 'coffee',
  },
  {
    id: 'f-04',
    title: 'Whisper of the Spoon',
    text: 'Beware of spoons that vanish into the sink; one of them is plotting a career as a garden trowel.',
    note: 'Lucky omen: Shiny pewter',
    icon: 'moon',
  },
  {
    id: 'f-05',
    title: 'The Grand Pebble Forecast',
    text: 'You shall soon discover an exceptionally smooth pebble—or an exceptionally clean pocket.',
    note: 'Lucky omen: Pocket lint of destiny',
    icon: 'gem',
  },
  {
    id: 'f-06',
    title: 'Blessing of the Sleepy Moss',
    text: 'A very short afternoon nap will briefly convince you that it is the year 1842.',
    note: 'Lucky omen: Patchwork quilt',
    icon: 'sprout',
  },
  {
    id: 'f-07',
    title: 'The Frog Choir Verdict',
    text: 'Three tiny frogs in a distant ditch have voted you Most Likely to Find a Lost Pen.',
    note: 'Lucky omen: Blue ink',
    icon: 'pen',
  },
  {
    id: 'f-08',
    title: 'Omen of the Friendly Breeze',
    text: 'The wind will blow one stray leaf directly onto your shoulder as a badge of mild honor.',
    note: 'Lucky omen: Birch leaf',
    icon: 'wind',
  },
  {
    id: 'f-09',
    title: 'Secret of the Breadbasket',
    text: 'Your next slice of toast will land butter-side up, provided you hum a silly tune while buttering it.',
    note: 'Lucky omen: Golden crust',
    icon: 'sun',
  },
  {
    id: 'f-10',
    title: 'The Wise Tadpole’s Riddle',
    text: 'Whatever minor inconvenience annoys you today will make a surprisingly funny story by Friday.',
    note: 'Lucky omen: Rippling pond',
    icon: 'smile',
  },
  {
    id: 'f-11',
    title: 'Chart of the Wandering Cloud',
    text: 'Look up soon: a cloud shaped faintly like a loaf of bread is bringing peaceful news.',
    note: 'Lucky omen: Fluffy cumulus',
    icon: 'cloud-rain',
  },
  {
    id: 'f-12',
    title: 'The Tin-Box Prophecy',
    text: 'A forgotten treat or neat receipt awaits you inside a coat pocket you have not worn since spring.',
    note: 'Lucky omen: Brass zipper',
    icon: 'gift',
  },
  {
    id: 'f-13',
    title: 'Counsel of the Spectacled Toad',
    text: 'Do not trust any squirrel wearing an imaginary waistcoat; trust all cats sitting inside cardboard boxes.',
    note: 'Lucky omen: Round spectacles',
    icon: 'glasses',
  },
  {
    id: 'f-14',
    title: 'The Singing Kettle Decree',
    text: 'Good fortune arrives when you stop looking for your keys and check the bowl right beside the door.',
    note: 'Lucky omen: Brass key',
    icon: 'key',
  },
  {
    id: 'f-15',
    title: 'Augury of the Tiny Umbrella',
    text: 'Carry an umbrella and the sun will beam; leave it home and you will only meet polite drizzle.',
    note: 'Lucky omen: Polka-dot brim',
    icon: 'umbrella',
  },
  {
    id: 'f-16',
    title: 'Scroll of the Cozy Slipper',
    text: 'Your left foot feels slightly wiser than your right foot today. Let it lead you toward the kitchen.',
    note: 'Lucky omen: Wool slipper',
    icon: 'footprints',
  },
  {
    id: 'f-17',
    title: 'The Lantern Beetle’s Hint',
    text: 'A sudden burst of curiosity at 9:47 PM will teach you an odd animal fact you will share for years.',
    note: 'Lucky omen: Warm lantern',
    icon: 'flame',
  },
  {
    id: 'f-18',
    title: 'Almanac of the Soft Pillow',
    text: 'Tonight both sides of your pillow shall feel remarkably cool on the first flip.',
    note: 'Lucky omen: Crescent moon',
    icon: 'moon',
  },
  {
    id: 'f-19',
    title: 'Fable of the Brass Bell',
    text: 'Someone you like is about to send you a meme, a recipe, or an unexpectedly sweet message.',
    note: 'Lucky omen: Silver chime',
    icon: 'bell',
  },
  {
    id: 'f-20',
    title: 'The Snail Mail Oracle',
    text: 'Slow progress today still counts as glorious travel. Even the garden snail reaches the lettuce eventually.',
    note: 'Lucky omen: Spiral shell',
    icon: 'shell',
  },
  {
    id: 'f-21',
    title: 'Crown of the Dandelion',
    text: 'You are secretly royalty in a kingdom composed entirely of houseplants and stray bookmarks.',
    note: 'Lucky omen: Paper crown',
    icon: 'crown',
  },
  {
    id: 'f-22',
    title: 'Note from the Pond Orchestra',
    text: 'A song you loved four years ago will play inside your head and refuse to leave until dinner.',
    note: 'Lucky omen: Treble hum',
    icon: 'music',
  },
  {
    id: 'f-23',
    title: 'The Dog-Eared Chapter',
    text: 'Open any nearby book at random and the third noun you see is your unofficial mascot for the week.',
    note: 'Lucky omen: Ribbon bookmark',
    icon: 'book',
  },
  {
    id: 'f-24',
    title: 'Starlight on the Duckpond',
    text: 'An unexpectedly kind coincidence is lining up just around the corner—keep your pockets ready.',
    note: 'Lucky omen: Five-point star',
    icon: 'star',
  },
  {
    id: 'f-25',
    title: 'The Featherweight Decree',
    text: 'A problem that looked like a boulder this morning will shrink to the size of a blueberry by sunset.',
    note: 'Lucky omen: Wren feather',
    icon: 'feather',
  },
  {
    id: 'f-26',
    title: 'Compass of the Afternoon Walk',
    text: 'Turning left instead of right on a familiar path will reward you with a very cute dog sighting.',
    note: 'Lucky omen: Pocket compass',
    icon: 'compass',
  },
  {
    id: 'f-27',
    title: 'The Pressed-Petal Promise',
    text: 'Something you planted—a habit, a note, or a friendly hello—is quietly sprouting roots.',
    note: 'Lucky omen: Pink petal',
    icon: 'flower',
  },
  {
    id: 'f-28',
    title: 'Wisdom of the Second Biscuit',
    text: 'Never underestimate the restorative power of eating a small snack while sitting in a sunny spot.',
    note: 'Lucky omen: Sugar dust',
    icon: 'heart',
  },
  {
    id: 'f-29',
    title: 'The Fern Frond Forecast',
    text: 'Your patience with a slow Tuesday will be repaid with an extra-good Friday evening.',
    note: 'Lucky omen: Curled fern',
    icon: 'leaf',
  },
  {
    id: 'f-30',
    title: 'Grand Frog Decree No. 30',
    text: 'You will soon laugh at something completely ridiculous—and feel ten pounds lighter afterward.',
    note: 'Lucky omen: Lily blossom',
    icon: 'smile',
  },
];

export const SIDE_QUESTS: CapsuleItem[] = [
  {
    id: 'q-01',
    title: 'The Hydration Potion',
    text: 'Pour yourself a full glass of cool water and drink it slowly while looking away from every screen.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'droplets',
  },
  {
    id: 'q-02',
    title: 'Cloud Spotting Survey',
    text: 'Look out the nearest window for two minutes and name the strangest shape you spot in the sky.',
    note: 'Under 3 minutes · Safe & free',
    icon: 'cloud-rain',
  },
  {
    id: 'q-03',
    title: 'The Five-Item Rescue',
    text: 'Pick up five stray items near you—cups, pens, wrappers, or papers—and return them to their rightful homes.',
    note: 'Under 4 minutes · Safe & free',
    icon: 'sprout',
  },
  {
    id: 'q-04',
    title: 'Shoulder Un-Scrunching',
    text: 'Roll your shoulders backward ten times, drop them away from your ears, and take three slow belly breaths.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'wind',
  },
  {
    id: 'q-05',
    title: 'Tiny Frog Sketch',
    text: 'Grab any scrap of paper and doodle a tiny frog wearing a ridiculous hat in sixty seconds flat.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'pen',
  },
  {
    id: 'q-06',
    title: 'The Thank-You Dispatch',
    text: 'Send a quick two-line message to someone you appreciate, just to tell them one nice thing you thought of.',
    note: 'Under 4 minutes · Safe & free',
    icon: 'heart',
  },
  {
    id: 'q-07',
    title: 'Shelf Explorer',
    text: 'Walk over to a bookshelf or drawer, pick up an item you forgot you owned, and admire it for a minute.',
    note: 'Under 3 minutes · Safe & free',
    icon: 'book',
  },
  {
    id: 'q-08',
    title: 'Warm Mug Ceremony',
    text: 'Make yourself a simple cup of tea, cocoa, or warm water with lemon, and savor the first three sips quietly.',
    note: 'Under 6 minutes · Safe & free',
    icon: 'coffee',
  },
  {
    id: 'q-09',
    title: 'The Fresh-Air Patrol',
    text: 'Step outside or crack a window wide open for three minutes and count how many birds or leaves you notice.',
    note: 'Under 4 minutes · Safe & free',
    icon: 'bird',
  },
  {
    id: 'q-10',
    title: 'Tab Clearing Ritual',
    text: 'Close at least five open browser tabs or old phone notifications you no longer actually need.',
    note: 'Under 3 minutes · Safe & free',
    icon: 'compass',
  },
  {
    id: 'q-11',
    title: 'The Gentle Stretch Quest',
    text: 'Stand up, reach both arms high toward the ceiling like a tall reed, and gently sway side to side.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'leaf',
  },
  {
    id: 'q-12',
    title: 'Playlist Time-Travel',
    text: 'Play one favorite comforting song from start to finish without checking anything else while it plays.',
    note: 'Under 5 minutes · Safe & free',
    icon: 'music',
  },
  {
    id: 'q-13',
    title: 'The Three-Good-Things List',
    text: 'Jot down three tiny things from today or yesterday that made you smile, even if one was just good toast.',
    note: 'Under 4 minutes · Safe & free',
    icon: 'star',
  },
  {
    id: 'q-14',
    title: 'Dust-Bunny Eviction',
    text: 'Wipe down your desk, keyboard, or nightstand with a soft cloth so your corner of the pond feels brand new.',
    note: 'Under 5 minutes · Safe & free',
    icon: 'feather',
  },
  {
    id: 'q-15',
    title: 'The Sunshine Soak',
    text: 'Find the brightest patch of natural light in your home and sit or stand in it for three peaceful minutes.',
    note: 'Under 4 minutes · Safe & free',
    icon: 'sun',
  },
  {
    id: 'q-16',
    title: 'Plant & Leaf Check-In',
    text: 'Check on a houseplant or peek at a tree outside—notice its newest leaf or give dry soil a sip of water.',
    note: 'Under 3 minutes · Safe & free',
    icon: 'flower',
  },
  {
    id: 'q-17',
    title: 'The Jaw & Brow Melt',
    text: 'Unclench your jaw, smooth your forehead, wiggle your toes inside your socks, and exhale slowly.',
    note: 'Under 1 minute · Safe & free',
    icon: 'smile',
  },
  {
    id: 'q-18',
    title: 'Photo Album Treasure Hunt',
    text: 'Scroll back exactly one year in your camera roll and revisit one cheerful photo you forgot about.',
    note: 'Under 3 minutes · Safe & free',
    icon: 'gem',
  },
  {
    id: 'q-19',
    title: 'The Bookmark Craft',
    text: 'Fold a spare sticky note or scrap cardstock into a neat corner bookmark and draw a tiny star on it.',
    note: 'Under 5 minutes · Safe & free',
    icon: 'gift',
  },
  {
    id: 'q-20',
    title: 'Hallway Footsteps Quest',
    text: 'Take a slow five-minute stroll around your room, hallway, or porch just to wake up your legs.',
    note: 'Under 6 minutes · Safe & free',
    icon: 'footprints',
  },
  {
    id: 'q-21',
    title: 'The Cool-Water Splash',
    text: 'Wash your hands slowly with warm soap or splash cool water on your wrists for an instant refresh.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'droplets',
  },
  {
    id: 'q-22',
    title: 'One-Song Tidy Sprint',
    text: 'Put on one upbeat three-minute song and straighten up just one surface until the music fades out.',
    note: 'Under 4 minutes · Safe & free',
    icon: 'bell',
  },
  {
    id: 'q-23',
    title: 'The Spectacles Polish',
    text: 'Clean your glasses, phone screen, or monitor gently so the world looks crisp and bright again.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'glasses',
  },
  {
    id: 'q-24',
    title: 'Pocket-Sized Daydream',
    text: 'Close your eyes for ninety seconds and picture your ideal cozy treehouse or seaside cottage in detail.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'moon',
  },
  {
    id: 'q-25',
    title: 'The Recipe Scout',
    text: 'Look inside your fridge or pantry and invent a fun name for a snack made from two things you already have.',
    note: 'Under 4 minutes · Safe & free',
    icon: 'flame',
  },
  {
    id: 'q-26',
    title: 'Gentle Neck Circles',
    text: 'Slowly tilt your head side to side and trace three gentle half-circles to thank your neck for holding your brain.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'shell',
  },
  {
    id: 'q-27',
    title: 'Future-You Postcard',
    text: 'Write a two-sentence encouraging note to yourself for tomorrow morning and leave it where you will see it.',
    note: 'Under 4 minutes · Safe & free',
    icon: 'key',
  },
  {
    id: 'q-28',
    title: 'The Cozy Blanket Fort',
    text: 'Adjust your chair cushion, fluff a pillow, or drape a warm sweater around your shoulders for max comfort.',
    note: 'Under 2 minutes · Safe & free',
    icon: 'crown',
  },
  {
    id: 'q-29',
    title: 'Soundscape Listener',
    text: 'Sit still for two minutes and try to identify four distinct sounds—like wind, a hum, footsteps, or birdsong.',
    note: 'Under 3 minutes · Safe & free',
    icon: 'umbrella',
  },
  {
    id: 'q-30',
    title: 'The Easy First Step',
    text: 'Pick one tiny task you have been putting off and spend just five gentle minutes starting it—no finishing required.',
    note: 'Under 6 minutes · Safe & free',
    icon: 'compass',
  },
];

export const COMPLIMENTS: CapsuleItem[] = [
  {
    id: 'c-01',
    title: 'Note from the Lily Pad',
    text: 'You bring a wonderfully steady, thoughtful warmth to every room—even the quiet digital ones.',
    note: 'Sealed by the Wise Frog',
    icon: 'heart',
  },
  {
    id: 'c-02',
    title: 'The Spectacled Frog’s Praise',
    text: 'Your curiosity is charming! Asking small questions and noticing little details makes the world richer.',
    note: 'Sealed by the Wise Frog',
    icon: 'glasses',
  },
  {
    id: 'c-03',
    title: 'Gentle Pond Affirmation',
    text: 'You have survived 100% of your toughest days with far more grace and grit than you give yourself credit for.',
    note: 'Sealed by the Wise Frog',
    icon: 'sprout',
  },
  {
    id: 'c-04',
    title: 'The Starlight Badge',
    text: 'People feel noticeably safer and more at ease around you when you are simply being yourself.',
    note: 'Sealed by the Wise Frog',
    icon: 'star',
  },
  {
    id: 'c-05',
    title: 'Whisker-Warm Kindness',
    text: 'Your taste in cozy things, little jokes, and creative ideas is honestly top-tier.',
    note: 'Sealed by the Wise Frog',
    icon: 'coffee',
  },
  {
    id: 'c-06',
    title: 'The Patient Reed Honor',
    text: 'Even when things move slowly, your quiet persistence is doing magic behind the scenes.',
    note: 'Sealed by the Wise Frog',
    icon: 'leaf',
  },
  {
    id: 'c-07',
    title: 'Ribbon of Good Humor',
    text: 'Your laugh is the kind that makes other people want to laugh too—never hoard it!',
    note: 'Sealed by the Wise Frog',
    icon: 'smile',
  },
  {
    id: 'c-08',
    title: 'The Moonbeam Keepsake',
    text: 'You care deeply about doing things well, and that sincere heart shines through your work.',
    note: 'Sealed by the Wise Frog',
    icon: 'moon',
  },
  {
    id: 'c-09',
    title: 'Pressed Blossom Card',
    text: 'You are allowed to rest, move gently, and still be proud of who you are today.',
    note: 'Sealed by the Wise Frog',
    icon: 'flower',
  },
  {
    id: 'c-10',
    title: 'Order of the Golden Acorn',
    text: 'Your brain connects clever dots that most folks walk right past without noticing.',
    note: 'Sealed by the Wise Frog',
    icon: 'gem',
  },
  {
    id: 'c-11',
    title: 'The Storybook Scroll',
    text: 'Friends remember your small kindnesses long after you have forgotten you offered them.',
    note: 'Sealed by the Wise Frog',
    icon: 'book',
  },
  {
    id: 'c-12',
    title: 'Sunny Meadow Dispatch',
    text: 'Just showing up and trying today—even imperfectly—is genuinely admirable.',
    note: 'Sealed by the Wise Frog',
    icon: 'sun',
  },
  {
    id: 'c-13',
    title: 'The Gentle Breeze Note',
    text: 'You listen with real attention, which is one of the rarest and kindest gifts anyone can offer.',
    note: 'Sealed by the Wise Frog',
    icon: 'wind',
  },
  {
    id: 'c-14',
    title: 'Velvet Cape Commendation',
    text: 'You have an endearing spark of imagination that turns ordinary afternoons into little adventures.',
    note: 'Sealed by the Wise Frog',
    icon: 'feather',
  },
  {
    id: 'c-15',
    title: 'The Cozy Lantern Award',
    text: 'Your presence makes awkward moments softer and good moments twice as bright.',
    note: 'Sealed by the Wise Frog',
    icon: 'flame',
  },
  {
    id: 'c-16',
    title: 'Crown of Quiet Bravery',
    text: 'Trying something new or unfamiliar takes real courage, and you handle it with quiet dignity.',
    note: 'Sealed by the Wise Frog',
    icon: 'crown',
  },
  {
    id: 'c-17',
    title: 'Songbird’s Compliment',
    text: 'The way you notice beauty in small, everyday moments is a genuine superpower.',
    note: 'Sealed by the Wise Frog',
    icon: 'bird',
  },
  {
    id: 'c-18',
    title: 'The Silver Chime Note',
    text: 'You are far more capable and resourceful than your inner critic remembers.',
    note: 'Sealed by the Wise Frog',
    icon: 'bell',
  },
  {
    id: 'c-19',
    title: 'Dewdrop Appreciation',
    text: 'Your honesty and thoughtfulness make it easy for people to trust you.',
    note: 'Sealed by the Wise Frog',
    icon: 'droplets',
  },
  {
    id: 'c-20',
    title: 'The Compass Rose Medal',
    text: 'Even when you feel unsure of the path, your values point you in a good, kind direction.',
    note: 'Sealed by the Wise Frog',
    icon: 'compass',
  },
  {
    id: 'c-21',
    title: 'Rainy-Day Umbrella Pass',
    text: 'You have a knack for comforting people just by being calm, patient, and genuinely present.',
    note: 'Sealed by the Wise Frog',
    icon: 'umbrella',
  },
  {
    id: 'c-22',
    title: 'The Keepsake Key',
    text: 'You deserve the same gentleness and encouragement that you so freely give to everyone else.',
    note: 'Sealed by the Wise Frog',
    icon: 'key',
  },
  {
    id: 'c-23',
    title: 'Melody of the Reeds',
    text: 'Your enthusiasm when talking about things you love is completely contagious in the best way.',
    note: 'Sealed by the Wise Frog',
    icon: 'music',
  },
  {
    id: 'c-24',
    title: 'The Spiral Shell Honor',
    text: 'Growing at your own natural pace is wise, not behind. You are blooming right on schedule.',
    note: 'Sealed by the Wise Frog',
    icon: 'shell',
  },
  {
    id: 'c-25',
    title: 'Ink & Parchment Praise',
    text: 'The care you put into small details shows how much heart you carry with you.',
    note: 'Sealed by the Wise Frog',
    icon: 'pen',
  },
  {
    id: 'c-26',
    title: 'Stepping-Stone Cheer',
    text: 'Look how far you have walked from where you were a year ago—those quiet steps really added up!',
    note: 'Sealed by the Wise Frog',
    icon: 'footprints',
  },
  {
    id: 'c-27',
    title: 'Gift of the Pond Wizard',
    text: 'You make the world feel a little kinder, softer, and funnier simply by being in it.',
    note: 'Sealed by the Wise Frog',
    icon: 'gift',
  },
  {
    id: 'c-28',
    title: 'The Cloud-Soft Reminder',
    text: 'You do not have to earn rest or kindness—you are already worthy of both right this second.',
    note: 'Sealed by the Wise Frog',
    icon: 'cloud-rain',
  },
  {
    id: 'c-29',
    title: 'The Cloverleaf Toast',
    text: 'Anyone lucky enough to share a cup of tea or a conversation with you leaves feeling glad they did.',
    note: 'Sealed by the Wise Frog',
    icon: 'heart',
  },
  {
    id: 'c-30',
    title: 'Grand Frog Compliment',
    text: 'You are doing wonderfully, truly—and this wise little frog is cheering for you with both webbed hands!',
    note: 'Sealed by the Wise Frog',
    icon: 'star',
  },
];

export const CAPSULE_COLLECTIONS: Record<JournalCategory, CapsuleItem[]> = {
  fortunes: FORTUNES,
  quests: SIDE_QUESTS,
  compliments: COMPLIMENTS,
};

export function pickRandomCapsule(
  category: JournalCategory,
  previousId?: string | null,
): CapsuleItem {
  const pool = CAPSULE_COLLECTIONS[category];
  const candidates = previousId ? pool.filter((item) => item.id !== previousId) : pool;
  const source = candidates.length > 0 ? candidates : pool;
  const index = Math.floor(Math.random() * source.length);
  return source[index];
}
