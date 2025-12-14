import { NavItem, Book, Chapter, LoreCategory } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/', color: 'hover:text-purple-400', borderColor: 'group-hover:border-purple-500' },
  { label: 'Works', path: '/works', color: 'hover:text-cyan-400', borderColor: 'group-hover:border-cyan-500' },
  { label: 'Discover', path: '/read', color: 'hover:text-pink-400', borderColor: 'group-hover:border-pink-500' },
  { label: 'World', path: '/world', color: 'hover:text-green-400', borderColor: 'group-hover:border-green-500' },
  { label: 'About', path: '/about', color: 'hover:text-orange-400', borderColor: 'group-hover:border-orange-500' },
];

export const BOOKS: Book[] = [
  {
    id: '1',
    title: 'Neon Gods of Tokyo',
    authorId: 'user_main',
    authorName: 'Alex Voss',
    series: 'The Circuit Chronicles, Book 1',
    description: 'In a city where deities are coded into the mainframe, a rogue patch threatens to delete reality itself.',
    status: 'In Progress',
    genre: ['Cyberpunk', 'Urban Fantasy'],
    coverImage: 'https://picsum.photos/400/600?grayscale&blur=1',
    accentColor: 'purple',
  },
  {
    id: '2',
    title: 'Zero Point Horizon',
    authorId: 'user_other',
    authorName: 'Sarah Chen',
    description: 'A deep space salvage crew discovers a derelict ship that technically doesn\'t exist yet.',
    status: 'Planning',
    genre: ['Sci-Fi', 'Horror'],
    coverImage: 'https://picsum.photos/400/601?grayscale',
    accentColor: 'cyan',
  },
  {
    id: '3',
    title: 'The Alchemist\'s Firewall',
    authorId: 'user_main',
    authorName: 'Alex Voss',
    series: 'The Circuit Chronicles, Book 2',
    description: 'Magic is just undocumented code. And someone lost the documentation.',
    status: 'Outlined',
    genre: ['Cyberpunk', 'Fantasy'],
    coverImage: 'https://picsum.photos/400/602?grayscale',
    accentColor: 'pink',
  },
];

const SAMPLE_CONTENT = [
  "The rain in Neo-Shinjuku didn't wash things clean; it just made the grime slicker. I pulled my collar up against the chemical drizzle, watching the neon reflections distort in the puddles like glitching video files. The data-courier was late. In my line of work, late usually meant dead, or worse—erased.",
  "I checked my chrono-implant. 02:45 AM. The city was humming with the low-frequency thrum of the servers cooling beneath the pavement. Steam vented from the grates, illuminated by the holographic advertisements selling dreams that nobody could afford.",
  "\"You look lost, chummer,\" a voice synthesized from the shadows. A street samurai, low-level. Chrome plating on his arm was rusted at the joints. He didn't know who he was talking to.",
  "I tapped the neural shunt behind my ear, readying a packet of malware. \"Not lost,\" I said, my voice scratching like static. \"Just buffering.\"",
  "The samurai laughed, a sound like grinding gears. He stepped into the light of a pink neon noodle shop sign. \"This is 8-Triad turf. Toll is five hundred creds or your left eye.\"",
  "It was going to be one of those nights. I sighed, the breath fogging in the cold air. The malware packet compiled in my mind, a jagged spear of code ready to fry his cybernetics. \"How about I give you a system reset instead?\"",
  "He lunged. I didn't move my physical body. I moved my mind. I jacked into his local network, bypassing the cheap firewall in milliseconds. I found the driver for his optical sensors and simply... turned them off.",
  "The samurai stumbled, clawing at his eyes. \"Blind! I'm blind!\" he screamed, thrashing at the empty air.",
  "I walked past him, stepping over the puddle. The data-courier was definitely not coming. Which meant I had to go find the source myself. The neon lights flickered above, watching, always watching.",
  "Welcome to the machine."
];

export const CHAPTERS: Chapter[] = [
  // Book 1 Chapters
  { 
    id: '101', 
    bookId: '1', 
    number: 1, 
    title: 'Initialize', 
    date: '2023-10-01', 
    wordCount: 2450, 
    available: true,
    content: SAMPLE_CONTENT
  },
  { 
    id: '102', 
    bookId: '1', 
    number: 2, 
    title: 'Handshake Protocol', 
    date: '2023-10-08', 
    wordCount: 3100, 
    available: true,
    content: [
      "The handshake protocol failed immediately. Of course it did. Nothing in the Undercity ever connected on the first try.",
      "I sat in the back of the net-cafe, surrounded by the smell of ozone and stale ramen. The deck in front of me was a custom job, pieced together from scrap military hardware and black-market processors. It wasn't pretty, but it ran hot and fast.",
      "\"Connection refused,\" the HUD scrolled across my retina.",
      "\"Override,\" I muttered, typing commands with thought-speed.",
      "The bartender, a cyborg with more metal than flesh, slid a drink onto my table. \"You're drawing a lot of power, kid. Grid is spiking.\"",
      "\"Put it on my tab,\" I said, not looking up. I was close. The encryption key was shifting, a polymorphic algorithm that adapted every time I touched it. Smart. But I was stubborn.",
      "Suddenly, the screen went black. A single line of text appeared in burning green pixel-font.",
      "HELLO WORLD.",
      "My heart stopped. That wasn't the target server. That was something else. Something older."
    ]
  },
  { 
    id: '103', 
    bookId: '1', 
    number: 3, 
    title: 'Buffer Overflow', 
    date: '2023-10-15', 
    wordCount: 2800, 
    available: true,
    content: SAMPLE_CONTENT 
  },
  { 
    id: '104', 
    bookId: '1', 
    number: 4, 
    title: 'Null Pointer', 
    date: '2023-10-22', 
    wordCount: 3500, 
    available: true,
    content: SAMPLE_CONTENT 
  },
  { 
    id: '105', 
    bookId: '1', 
    number: 5, 
    title: 'Garbage Collection', 
    date: '2023-10-29', 
    wordCount: 2900, 
    available: false,
    content: [] 
  },
  { 
    id: '106', 
    bookId: '1', 
    number: 6, 
    title: 'System Halt', 
    date: '2023-11-05', 
    wordCount: 3200, 
    available: false,
    content: [] 
  },
  
  // Book 2 Sample
  { 
    id: '201', 
    bookId: '2', 
    number: 1, 
    title: 'Prologue: The Void', 
    date: 'TBA', 
    wordCount: 1200, 
    available: false,
    content: [] 
  },
  
  // Book 3 Sample
  { 
    id: '301', 
    bookId: '3', 
    number: 1, 
    title: 'The First Transmutation', 
    date: 'TBA', 
    wordCount: 1500, 
    available: false,
    content: [] 
  },
];

export const LORE_CATEGORIES: LoreCategory[] = [
  { id: '1', title: 'Power Systems', description: 'The mechanics of Aether-coding and neural-mancy.', color: 'purple', icon: 'zap' },
  { id: '2', title: 'Factions', description: 'Megacorps, street gangs, and the Church of Silicon.', color: 'cyan', icon: 'users' },
  { id: '3', title: 'Characters', description: 'Dossiers on protagonists, antagonists, and NPCs.', color: 'pink', icon: 'user' },
  { id: '4', title: 'Locations', description: 'Maps of Neo-Shinjuku and the Undercity.', color: 'green', icon: 'map' },
];