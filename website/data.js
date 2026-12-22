/* Content for the portfolio. Every fact here comes from the CVs, the previous
   Wix portfolio, nubecreativeroom.com or the public pages of each platform. */

const IMG = 'assets/img/';

window.PROJECTS = [
  {
    slug: 'nube',
    featured: true,
    name: 'Nube Creative Room',
    role: 'Founder · Project Manager & Marketing',
    period: 'Aug 2026 — Present',
    place: 'Bogotá, Colombia',
    cover: IMG + 'nube/logo-main.png',
    coverContain: true,
    tagline: 'A creative room for artists.',
    intro: [
      'Nube is a creative studio I am building for artists who want to turn their ideas into projects with identity. We combine creativity, strategy and direction to build the universe that lives around the music.',
      'As founder, project manager and marketing lead, I am developing a studio focused on artist marketing, branding, social media, release strategy and music production, and building content and marketing strategies for emerging artists and projects, including Caset and Julee.'
    ],
    links: [
      { label: 'nubecreativeroom.com', href: 'https://nubecreativeroom.com/' },
      { label: 'Instagram', href: 'https://www.instagram.com/nubecreativeroom/' }
    ],
    pillars: [
      { title: 'Identity', text: 'Visual identity · Branding · Creative direction' },
      { title: 'Strategy', text: 'Release · Growth · DSP · Marketing · Paid Media' },
      { title: 'Creativity', text: 'Campaigns · Content · Concepts · Visuals' },
      { title: 'Experience', text: 'Shows · Experiences · Activations' }
    ],
    identity: {
      banner: { src: IMG + 'nube/banner.png', alt: 'Nube — The room behind the artist' },
      logos: [
        { src: IMG + 'nube/logo-main.png', alt: 'Nube logo with mascot' },
        { src: IMG + 'nube/logo-stacked.png', alt: 'Nube stacked logo' }
      ],
      mascots: ['notebook', 'mic', 'guitar', 'headphones', 'attitude'].map(m => ({
        src: IMG + 'nube/mascot-' + m + '.png',
        alt: 'Nube mascot — ' + m
      }))
    },
    caset: {
      title: 'Caset',
      text: 'One of the first projects developed at Nube, now its own project. A day-in-the-life vlog from the work sessions at Nube.',
      video: 'assets/video/caset-vlog.mp4',
      poster: IMG + 'nube/caset-f00.jpg'
    }
  },
  {
    slug: 'immigration-records',
    name: 'Immigration Records',
    role: 'Digital Marketing & Community Manager',
    period: '2025 — 2026',
    place: 'Remote · Miami',
    cover: IMG + 'immigration/post-2.jpg',
    logo: { src: IMG + 'immigration/logo.jpg', bg: 'rgb(2, 70, 231)', size: '58%' },
    tagline: 'Independent music label.',
    intro: [
      'Content planning, publishing and community management for the label’s Instagram, LinkedIn and YouTube. Monthly content calendars to promote artists, releases and events, in coordination with artists, designers and creative teams.',
      'For the Immigration Records Presents YouTube channel I created and published weekly videos (music with Suno, editing in CapCut) and tracked watch time, click-through rate and retention.'
    ],
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/immigrationrecords' },
      { label: 'YouTube', href: 'https://www.youtube.com/@immigration-records-presents' }
    ],
    stats: [
      { value: '484,932', label: 'Instagram views · 90 days' },
      { value: '71,294', label: 'Accounts reached · +540.9%' },
      { value: '95.8%', label: 'Views from non-followers' },
      { value: '4.3K', label: 'YouTube views · 28 days' }
    ],
    statsNote: 'Instagram Insights, Oct 16 — Jan 13. YouTube Analytics, Immigration Records Presents.',
    videos: [
      { title: 'Bailando Sin Frenos', href: 'https://youtu.be/0ByUpEb7aQQ', src: IMG + 'immigration/yt-bailando.jpg' },
      { title: 'La Cintura Que Baila', href: 'https://youtu.be/cLY0O-nKO44', src: IMG + 'immigration/yt-cintura.jpg' }
    ],
    insights: ['insights-1', 'insights-3', 'insights-2', 'youtube-1', 'youtube-2']
      .map(f => ({ src: IMG + 'immigration/' + f + '.jpg', alt: 'Immigration Records — ' + f.replace('-', ' ') })),
    gallery: ['post-2', 'post-1', 'post-3', 'post-4', 'post-6', 'post-5'].map(f => ({ src: IMG + 'immigration/' + f + '.jpg', alt: 'Immigration Records — ' + f.replace('-', ' ') }))
  },
  {
    slug: 'unsin',
    name: 'UNSIN Music Festival',
    role: 'Digital Marketing & Community Manager',
    period: '2025 — 2026',
    place: 'Remote · Wynwood, Miami',
    cover: IMG + 'unsin/post-2.jpg',
    logo: { src: IMG + 'unsin/logo.jpg', bg: 'rgb(196, 184, 170)', size: '100%' },
    tagline: 'Music festival & conference.',
    intro: [
      'Social media content for UNSIN Live 2026, the music festival and conference in Wynwood, Miami: planning and scheduling posts around campaign launches and announcements, and replying to comments and messages to build community.'
    ],
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/unsinlive/' }
    ],
    stats: [
      { value: '186,270', label: 'Instagram views · 90 days' },
      { value: '35,569', label: 'Accounts reached · +20.7%' },
      { value: '86.1%', label: 'Views from non-followers' }
    ],
    statsNote: 'Instagram Insights, Oct 16 — Jan 13.',
    insights: ['insights-1', 'insights-2', 'insights-3']
      .map(f => ({ src: IMG + 'unsin/' + f + '.jpg', alt: 'UNSIN Music Festival — ' + f.replace('-', ' ') })),
    gallery: ['post-2', 'post-1', 'post-3', 'post-4', 'post-5']
      .map(f => ({ src: IMG + 'unsin/' + f + '.jpg', alt: 'UNSIN Music Festival — ' + f.replace('-', ' ') }))
  },
  {
    slug: 'sunny-bridges',
    name: 'Sunny Bridges Properties',
    role: 'Operational Client Service',
    period: 'Oct 2025 — Present',
    place: 'Remote · Miami & New York',
    cover: IMG + 'sunny/post-1.jpg',
    logo: { src: IMG + 'sunny/logo.jpg', bg: '#ffffff', size: '62%', outline: true },
    tagline: 'Short-term rentals in New York.',
    intro: [
      'Client service and guest support across digital channels, operations structured in Excel and Notion, and support in digital marketing campaigns for Meta Ads. Instagram content presenting the company, its founder and its services.'
    ],
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/sunnybridges.us/' }
    ],
    gallery: ['post-1', 'post-2', 'post-3', 'post-4', 'post-5', 'post-6']
      .map(f => ({ src: IMG + 'sunny/' + f + '.jpg', alt: 'Sunny Bridges Properties — ' + f.replace('-', ' ') }))
  }
];

window.DISCOGRAPHY = [
  { artist: 'Fruto del Madero, Laura Mantilla', title: 'Ya Nació', src: IMG + 'audio/ya-nacio.jpg',
    href: 'https://open.spotify.com/track/6pujKpbk8ml6J2Yvp5BF4t', platform: 'Spotify' },
  { artist: 'Fruto del Madero, Mari Ortiz', title: 'Te Esperaba', src: IMG + 'audio/te-esperaba.jpg',
    href: 'https://open.spotify.com/track/38RAGgwJclxtpk0lyjGWJc', platform: 'Spotify' },
  { artist: 'Tina Amell', title: 'Amado Por Ti', src: IMG + 'audio/amado-por-ti.jpg',
    href: 'https://open.spotify.com/track/7f4T2o5GPvmNCK8YJYYN7j', platform: 'Spotify' },
  { artist: 'Nicolás Giraldo', title: 'Huracán (Rock Cover)', src: IMG + 'audio/huracan.jpg',
    href: 'https://soundcloud.com/nicolas-giraldo-420373720/huracan-cover-rock', platform: 'SoundCloud' },
  { artist: 'Nicolás Giraldo', title: 'Bachata Rosa (Cover)', src: IMG + 'audio/bachata-rosa.jpg',
    href: 'https://soundcloud.com/nicolas-giraldo-420373720/bachata-rosa-cover', platform: 'SoundCloud' },
  { artist: 'Nicolás Giraldo', title: 'Harder To Breathe (Cover)', src: null,
    href: 'https://soundcloud.com/nicolas-giraldo-420373720/harder-to-breathe-cover', platform: 'SoundCloud' }
];

window.AUDIOVISUAL = [
  { artist: 'Short film', title: 'Music for short film', src: null,
    href: 'https://vimeo.com/1159807417', platform: 'Vimeo' },
  { artist: 'Post-production', title: 'Sound Design & Audio Editing', src: IMG + 'audio/sound-design.jpg',
    href: 'https://youtu.be/1tCSZNDqsDM', platform: 'YouTube' }
];

// Closing block of the audio page.
window.INTERACTIVE = [
  { name: 'FinalHaunted', kind: 'Interactive Audio Programming · Unity & C#',
    text: 'Academic project developed in collaboration with a professor. A C# script plays the footsteps and the sound cues for each location, and changes the mix when the player enters or leaves the bathroom.',
    image: { src: IMG + 'interactive/finalhaunted.jpg', alt: 'FinalHaunted project open in the Unity editor' } },
  { name: 'Environmental Audio System', kind: 'Interactive Audio Programming · Unity & C#',
    text: 'An AudioMixer with a separate ambience for each area of the level. I wrote the C# audio script that changes the mix as the player moves from one area to another.',
    image: { src: IMG + 'interactive/environmental-audio.jpg', alt: 'Unity editor with the AudioMixer groups, snapshots, and the Lowpass and Chorus effects' } }
];

window.EXPERIENCE = [
  { when: '2026 —', org: 'Nube Creative Room', role: 'Founder · Project Manager & Marketing' },
  { when: '2026', org: 'Mercor', role: 'AI Music & Audio Specialist' },
  { when: '2025 —', org: 'Sunny Bridges Properties', role: 'Operational Client Service' },
  { when: '2025 — 2026', org: 'Immigration Records & UNSIN Music Festival', role: 'Digital Marketing & Community Manager (Intern)' },
  { when: '2024 —', org: 'Freelance', role: 'Music Producer, Audio Engineer & Video Editor' },
  { when: '2023', org: 'Universidad de los Andes — Recording Studios', role: 'Sound Engineer & Studio Assistant' }
];
