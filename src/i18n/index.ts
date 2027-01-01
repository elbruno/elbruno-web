import { fr as frenchMessages, pt as portugueseMessages, zh as chineseMessages } from './messages';

export type Locale = 'en' | 'es' | 'fr' | 'pt' | 'zh-CN';
export type Page = '' | 'about' | 'projects' | 'speaking' | 'events';
export const locales: Locale[] = ['en', 'es', 'fr', 'pt', 'zh-CN'];
export const localeTags: Record<Locale, string> = {
  en: 'en',
  es: 'es',
  fr: 'fr',
  pt: 'pt',
  'zh-CN': 'zh-CN',
};
const localePaths: Record<Locale, string> = {
  en: '',
  es: 'es',
  fr: 'fr',
  pt: 'pt',
  'zh-CN': 'zh',
};
export const route = (locale: Locale, page: Page = '', beta = false) =>
  `${beta ? '/beta' : ''}${localePaths[locale] ? `/${localePaths[locale]}/` : '/'}${page ? `${page}/` : ''}`;

const en = {
  nav: {
    about: 'About',
    projects: 'Projects',
    speaking: 'Speaker Kit',
    events: 'Events',
    podcast: 'Podcast',
    blog: 'Blog',
  },
  skip: 'Skip to content',
  menu: 'Toggle navigation',
  theme: 'Toggle dark mode',
  home: 'Home',
  latestPodcastLabel: 'Latest from No Tiene Nombre',
  watchFullEvent: 'Watch the full event',
  eventsTitle: 'Events & appearances',
  eventsDescription:
    'Upcoming events, conference sessions, livestreams and community collaborations.',
  eventsCoverage:
    'A growing, curated archive of publicly verified appearances. More events are added after review.',
  upcomingEvents: 'Upcoming events',
  pastEvents: 'Past events',
  allEventsLink: 'Explore all events & appearances',
  allEvents: 'All events',
  allYears: 'All years',
  allTypes: 'All types',
  eventView: 'Show',
  eventYear: 'Year',
  eventType: 'Type',
  eventDetails: 'Event details',
  noEvents: 'No events match this selection.',
  noUpcomingEvents:
    'No upcoming events are currently announced. Explore the archive and series below.',
  eventTimeNote:
    'Session times are shown in Pacific time. Date-only entries show the verified event or broadcast date, with status changing at midnight UTC.',
  eventTypes: {
    conference: 'Conference',
    livestream: 'Livestream',
    collaboration: 'Collaboration',
  },
  eventStatus: { upcoming: 'Upcoming', live: 'Scheduled now', today: 'Today', past: 'Past event' },
  eyebrow: 'AI, code & a little curiosity',
  hello: "Hi, I'm Bruno",
  role: 'Cloud Advocate at GitHub / Microsoft, focused on AI Agents, AI and .NET.',
  intro:
    'I build practical AI and .NET examples with Azure and GitHub, then share what works with developer communities.',
  explore: 'Explore projects',
  speaker: 'Speaking resources',
  readBlog: 'Read the blog',
  seconds: 'Bruno in 30 seconds',
  secondsText:
    'Open-source projects, a Spanish-language podcast, technical writing and a small desk robot all find their way into the same curious corner of the internet.',
  more: 'A little more about me',
  facts: [
    'Cloud Advocate at GitHub / Microsoft',
    'AI Agents, AI + .NET',
    'Developer community',
    'No Tiene Nombre podcaster',
  ],
  what: 'What I do',
  areas: [
    {
      title: 'AI & Agents',
      text: 'From an idea to a working experiment. Practical AI, with code you can explore.',
      icon: 'robot',
    },
    {
      title: '.NET & C#',
      text: 'Tools, samples and hands-on demos for developers who like to build.',
      icon: 'code',
    },
    {
      title: 'Azure & Cloud',
      text: 'Connecting local experiments to cloud possibilities, one demo at a time.',
      icon: 'cloud',
    },
    {
      title: 'Developer Community',
      text: 'Learning out loud through GitHub, conversations and shared projects.',
      icon: 'people',
    },
  ],
  building: 'Building in public',
  buildingSub: 'Small experiments. Real code. Always something to learn.',
  allProjects: 'All projects',
  newTab: 'opens in a new tab',
  packagesEyebrow: 'Open source · NuGet',
  packagesTitle: 'AI & .NET libraries',
  packagesDirectory: 'Packages & libraries',
  packagesIntro:
    'Reusable .NET building blocks for local AI, document workflows and developer tools.',
  allLibraries: 'All packages & libraries',
  aboutLibraries: 'I also maintain open-source .NET libraries, from local AI to developer tools.',
  packageCategories: { ai: 'AI', dotnet: '.NET', tooling: 'Developer tooling' },
  packageVersion: 'Snapshot version',
  packageDownloads: 'Lifetime downloads',
  packageNuget: 'View on NuGet',
  packageSource: 'Source code',
  packageSnapshot: 'Package data updated',
  packageMetricsNote: 'Dashboard snapshot, not live metrics. Downloads are not users or installs.',
  packageStale: 'This snapshot is over seven days old; check NuGet for current information.',
  packageRetired: 'Retired',
  packageUnknown: 'Status unconfirmed',
  packageArchived: 'Repository archived',
  packageUnlisted: 'Unlisted on NuGet',
  packagesUnavailable:
    'Package details are unavailable. Explore the verified portfolio in the dashboard.',
  packageDashboard: 'Open full NuGet dashboard',
  packageDashboardNote: 'All tracked packages, versions, download trends & GitHub repositories.',
  repository: 'View repository',
  speaking: 'Speaking & community',
  speakingText:
    'Sometimes I close Visual Studio and talk to actual humans. Find event photos, topics and resources for your next event.',
  speakerKit: 'Open the speaker kit',
  podcast: 'Listen. Learn. Repeat.',
  podcastText: 'No Tiene Nombre: conversations about AI and technology, in Spanish.',
  listen: 'Listen to the podcast',
  github: 'From GitHub',
  githubSub: 'Curated repositories, with metadata from the GitHub API.',
  watch: 'Watch',
  watchSub: 'Demos, experiments and practical developer conversations.',
  read: 'Read',
  readSub: 'Notes from building, sharing and figuring things out.',
  latestPodcast: 'Latest episodes',
  empty: 'Fresh links are on their way. Explore the original source in the meantime.',
  sourceLink: 'Visit the source',
  elsewhere: 'Find me elsewhere',
  elsewhereSub: 'Follow the code. Join the conversation.',
  footer: 'Built with coffee, C#, AI and questionable amounts of GitHub Copilot.',
  independent: 'A personal website, not an official Microsoft publication.',
  source: 'Website source',
  artAlt: 'Bruno holding StackChan, a small desktop robot, in his home workspace.',
  artCaption: 'Bruno and StackChan, a real-world side project.',
  speakingPhotoAlt: 'Bruno speaking on stage at an AI Tour event in Ottawa.',
  officialHeadshot: 'Official headshot',
  officialHeadshotAlt: 'Official headshot of Bruno Capuano.',
  podiumPhotoOne: 'Speaking at a podium',
  podiumPhotoOneAlt: 'Bruno speaking at a podium in front of an event display.',
  podiumPhotoTwo: 'Speaking and gesturing',
  podiumPhotoTwoAlt: 'Bruno speaking and gesturing at a podium during an event.',
  downloadHeadshot: 'Download official headshot',
  downloadPodiumOne: 'Download speaking photo 1',
  downloadPodiumTwo: 'Download speaking photo 2',
  photoDimensions: 'Original: {width} × {height} JPG, {size} MiB',
  organizerResources: 'For event organizers',
  profileSummary:
    'Bruno shares practical demos and open-source experiments at the intersection of AI, .NET, Azure and GitHub.',
  downloadKit: 'Download the complete Speaker Kit (ZIP)',
  kitContents:
    'Includes three official photographs and media-use notes. The longer biography drafts are being reviewed privately.',
  mediaRightsPending:
    'These are authentic photographs with location metadata removed. Reuse rights are not included; please confirm permission and credit before publishing.',
  eventContactNote:
    'For availability and event-specific details, contact Bruno through his public LinkedIn profile. More talk recordings and a current CV can be added when available.',
  communityPhotoTitle: 'Developer community',
  communityPhotoText: 'Bruno at Buenos Aires Data Day, with the audience in the room.',
  runningPhotoTitle: 'Trail running',
  runningPhotoText: 'Bruno at a trail race finish, medal in hand.',
  acePhotoTitle: 'Time with Ace',
  acePhotoText: 'A quiet day outside with Ace.',
  winterTitle: 'Canadian winters',
  winterText:
    "Running in the snow with Ace. Because apparently running wasn't hard enough already.",
  winterPhotoAlt:
    'Bruno running with Ace along a snow-covered trail in a Canadian winter landscape.',
  countriesTitle: 'Three countries. One heart.',
  countriesText:
    "I've lived in Argentina, Spain, and Canada. Three countries that are equally part of who I am. Different places, different chapters, and a heart that belongs to all three.",
  upcomingTalks: 'Upcoming talks',
  streamsHeading: 'Upcoming streams',
  streamsArchive: 'Streams & series',
  streamsEyebrow: 'Learn live. Build together.',
  streamsDescription: 'Join me online for .NET, AI and a tiny robot with big plans.',
  streamsTimezone: 'All scheduled times are Pacific Time.',
  livestreamSeries: 'Livestream series',
  exploreSeries: 'Explore the series',
  episode: 'Episode',
  episodeResources: 'Episode resources',
  sessionRegistration: 'Event details & registration',
  watchSession: 'Watch the session',
  topicsPending: 'Topics and demos will be shared when confirmed.',
  botStreamingDetails: 'Live on Microsoft Reactor, in English.',
  proposedEpisodes: 'Explore proposed sessions',
  viewSessions: 'View sessions',
  speakingHighlight: 'Speaking highlight',
  sessionDetails: 'Session details',
  officialSession: 'View on the official agenda',
  agendaSource: 'Schedule: official agenda',
  talkStatus: { upcoming: 'Upcoming', live: 'Scheduled now', past: 'Past session' },
  speakingSummary:
    'I speak at events like the Microsoft Frontier Tour and share online series about AI, .NET and a tiny desk robot.',
  aboutTitle: 'Developer by trade. Curious by default.',
  aboutDescription:
    'Bruno Capuano is a Cloud Advocate at GitHub / Microsoft focused on AI Agents, AI and .NET, sharing practical work with developer communities.',
  storyHeading: 'Professional story',
  bio1: 'My work brings AI and .NET into hands-on examples for developers, using Azure and GitHub where they fit. I like keeping the code close to the idea so people can explore how it works.',
  bio2: 'I share those experiments through open-source projects, technical writing, speaking and conversations with developer communities. Away from the keyboard, there is a small robot, a Spanish-language podcast and an occasional trail.',
  skills: 'Things I work with',
  expertise: [
    'AI and agents',
    'C# and .NET',
    'Azure and cloud development',
    'GitHub Copilot and developer tools',
    'Developer advocacy and community',
  ],
  beyond: 'Beyond the code',
  beyondText:
    'Small robots, hardware tinkering, running and podcasting. Not every side project needs a business plan.',
  experience: 'Professional background',
  experienceIntro:
    'A concise, source-linked snapshot of the role and work that can be verified today.',
  currentPosition: 'Current position',
  earlierCareerPending:
    'Earlier roles and dates are not listed until they can be verified. No CV download is available yet.',
  verifyProfile: 'View public profile',
  selectedWork: 'Selected work',
  selectedWorkIntro: 'A few public projects and places to explore the work directly.',
  viewWork: 'Explore this work',
  projectsTitle: 'Built to learn. Shared to help.',
  projectsDescription: 'Real repositories, practical experiments and work in progress.',
  projectsNote:
    'These projects are editorially selected, not ranked by stars. Descriptions reflect their actual repositories.',
  speakingTitle: 'Speaker Kit for event organizers',
  speakingDescription: 'Speaker resources for event organizers, in English and Spanish.',
  titleLabel: 'Professional introduction',
  professionalTitle: 'Bruno Capuano, Cloud Advocate at GitHub / Microsoft. AI Agents, AI and .NET.',
  publicSpeakerBio:
    'He shares practical demos and open-source experiments at the intersection of AI, .NET, Azure and GitHub.',
  copyTitle: 'Copy introduction',
  copyDetails: 'Copy speaker details',
  copyFallbackLabel: 'Text to copy',
  copied: 'Copied to clipboard.',
  copyFailed:
    'Clipboard access is unavailable. The text is selected below; copy it with your keyboard.',
  photos: 'Headshots & media',
  topics: 'Things we can talk about',
  topicsList: [
    'Practical AI and agents',
    '.NET and C#',
    'Azure and cloud development',
    'GitHub Copilot and developer tools',
  ],
  illustrations: 'Illustrations, not headshots',
  illustrationText: 'Original website artwork, kept separate from approved event photography.',
  resources: 'Code, writing & conversations',
  resourcesText:
    'Explore the linked projects, blog and podcast. Confirm event-specific materials directly with Bruno through his public profile.',
  connect: 'Connect on LinkedIn',
  notFound: 'This route took a coffee break.',
  notFoundText: 'That page could not be found. The homepage is a good place to restart.',
  back: 'Back to the homepage',
  robotLabel: 'Say hello to the desk robot',
  robotMessages: [
    'All systems curious.',
    'Coffee is a dependency, right?',
    'It works on my tiny machine.',
    'No bugs. Just surprise features.',
  ],
  game: 'Play Bug Invaders',
  gameTitle: 'Bug Invaders',
  gameIntro: 'Bugs detected. Deploying a tiny spaceship.',
  gameInstructions:
    'Move with arrows or A/D. Shoot with Space. On touch screens, use the buttons below. Escape closes the game.',
  start: 'Start / restart',
  pause: 'Pause',
  resume: 'Resume',
  close: 'Close game',
  left: 'Move left',
  right: 'Move right',
  fire: 'Fire',
  score: 'Score',
  wave: 'Wave',
  lives: 'Lives',
  gameOver: 'Build failed. Try another deployment.',
  gameAlternative: 'Prefer a slower pace?',
  fixBug: 'Fix one bug',
  alternativeText:
    'Use this turn-based alternative to clear bugs at your own pace. Each fix adds a point, no timer or movement required.',
  gameReady: 'Ready when you are.',
  gamePaused: 'Paused.',
  mainNavigation: 'Main navigation',
  language: 'Language',
  technologies: 'Technologies',
  updated: 'Updated',
  snapshotRefreshed: 'Snapshot refreshed',
  snapshotUnrecorded: 'Cached snapshot. Refresh time not recorded.',
  channelPending: 'Channel verification pending.',
  robotPromo: 'Tiny robot, big curiosity',
  pageNotFound: 'page not found',
  socialImageAlt: 'Original illustration of a friendly desktop robot in a developer workspace.',
  deskRobotIllustrationAlt: 'Original illustrated desktop robot',
};

const es: typeof en = {
  nav: {
    about: 'Sobre mí',
    projects: 'Proyectos',
    speaking: 'Kit de charlas',
    events: 'Eventos',
    podcast: 'Podcast',
    blog: 'Blog',
  },
  skip: 'Saltar al contenido',
  menu: 'Abrir o cerrar navegación',
  theme: 'Cambiar tema oscuro',
  home: 'Inicio',
  latestPodcastLabel: 'Lo último de No Tiene Nombre',
  watchFullEvent: 'Ver el evento completo',
  eventsTitle: 'Eventos y participaciones',
  eventsDescription:
    'Próximos eventos, sesiones de conferencias, streams y colaboraciones con la comunidad.',
  eventsCoverage:
    'Un archivo en crecimiento de participaciones verificadas públicamente. Agregamos más eventos después de revisarlos.',
  upcomingEvents: 'Próximos eventos',
  pastEvents: 'Eventos pasados',
  allEventsLink: 'Ver todos los eventos y participaciones',
  allEvents: 'Todos los eventos',
  allYears: 'Todos los años',
  allTypes: 'Todos los tipos',
  eventView: 'Mostrar',
  eventYear: 'Año',
  eventType: 'Tipo',
  eventDetails: 'Detalles del evento',
  noEvents: 'No hay eventos que coincidan con esta selección.',
  noUpcomingEvents:
    'No hay próximos eventos anunciados. Explora el archivo y las series a continuación.',
  eventTimeNote:
    'Los horarios se muestran en hora del Pacífico. Las entradas sin horario muestran la fecha verificada del evento o emisión y cambian de estado a medianoche UTC.',
  eventTypes: { conference: 'Conferencia', livestream: 'Stream', collaboration: 'Colaboración' },
  eventStatus: {
    upcoming: 'Próximo',
    live: 'En horario de emisión',
    today: 'Hoy',
    past: 'Evento pasado',
  },
  eyebrow: 'IA, código y un poco de curiosidad',
  hello: 'Hola, soy Bruno',
  role: 'Cloud Advocate en GitHub / Microsoft, enfocado en agentes de IA, IA y .NET.',
  intro:
    'Creo ejemplos prácticos de IA y .NET con Azure y GitHub, y comparto lo que funciona con comunidades de desarrollo.',
  explore: 'Explorar proyectos',
  speaker: 'Recursos para eventos',
  readBlog: 'Leer el blog',
  seconds: 'Bruno en 30 segundos',
  secondsText:
    'Proyectos de código abierto, un podcast en español, artículos técnicos y un pequeño robot de escritorio conviven en este rincón curioso de internet.',
  more: 'Un poco más sobre mí',
  facts: [
    'Cloud Advocate en GitHub / Microsoft',
    'Agentes de IA, IA + .NET',
    'Comunidad de desarrollo',
    'Podcaster en No Tiene Nombre',
  ],
  what: 'Lo que hago',
  areas: [
    {
      title: 'IA y agentes',
      text: 'De una idea a un experimento que funciona. IA práctica, con código para explorar.',
      icon: 'robot',
    },
    {
      title: '.NET y C#',
      text: 'Herramientas, ejemplos y demos prácticas para quienes disfrutan crear.',
      icon: 'code',
    },
    {
      title: 'Azure y nube',
      text: 'Conectando experimentos locales con posibilidades en la nube, una demo a la vez.',
      icon: 'cloud',
    },
    {
      title: 'Comunidad',
      text: 'Aprender en público a través de GitHub, conversaciones y proyectos compartidos.',
      icon: 'people',
    },
  ],
  building: 'Construyendo en público',
  buildingSub: 'Pequeños experimentos. Código real. Siempre algo por aprender.',
  allProjects: 'Todos los proyectos',
  newTab: 'se abre en una pestaña nueva',
  packagesEyebrow: 'Código abierto · NuGet',
  packagesTitle: 'Librerías de IA y .NET',
  packagesDirectory: 'Paquetes y librerías',
  packagesIntro:
    'Componentes reutilizables para .NET: IA local, flujos de documentos y herramientas de desarrollo.',
  allLibraries: 'Todos los paquetes y librerías',
  aboutLibraries:
    'También mantengo librerías .NET de código abierto, desde IA local hasta herramientas de desarrollo.',
  packageCategories: { ai: 'IA', dotnet: '.NET', tooling: 'Herramientas de desarrollo' },
  packageVersion: 'Versión en la captura',
  packageDownloads: 'Descargas acumuladas',
  packageNuget: 'Ver en NuGet',
  packageSource: 'Código fuente',
  packageSnapshot: 'Datos de paquetes actualizados',
  packageMetricsNote:
    'Datos del dashboard, no métricas en vivo. Las descargas no son usuarios ni instalaciones.',
  packageStale: 'Estos datos tienen más de siete días; consulta NuGet para ver información actual.',
  packageRetired: 'Retirado',
  packageUnknown: 'Estado sin confirmar',
  packageArchived: 'Repositorio archivado',
  packageUnlisted: 'No listado en NuGet',
  packagesUnavailable:
    'Los detalles de paquetes no están disponibles. Explora el portfolio verificado en el dashboard.',
  packageDashboard: 'Abrir el dashboard completo de NuGet',
  packageDashboardNote:
    'Todos los paquetes, versiones, evolución de descargas y repositorios de GitHub.',
  repository: 'Ver repositorio',
  speaking: 'Charlas y comunidad',
  speakingText:
    'A veces cierro Visual Studio para conversar con gente de verdad. Aquí tienes fotos, temas y recursos para tu próximo evento.',
  speakerKit: 'Recursos para organizadores',
  podcast: 'Escuchar. Aprender. Repetir.',
  podcastText: 'No Tiene Nombre: conversaciones sobre IA y tecnología, en español.',
  listen: 'Escuchar el podcast',
  github: 'Desde GitHub',
  githubSub: 'Repositorios seleccionados, con datos de la API de GitHub.',
  watch: 'Ver',
  watchSub: 'Demos, experimentos y conversaciones prácticas para desarrolladores.',
  read: 'Leer',
  readSub: 'Notas de crear, compartir y descubrir cómo funcionan las cosas.',
  latestPodcast: 'Últimos episodios',
  empty: 'Los nuevos enlaces están en camino. Mientras tanto, puedes explorar la fuente original.',
  sourceLink: 'Visitar la fuente',
  elsewhere: 'También estoy por aquí',
  elsewhereSub: 'Sigue el código. Súmate a la conversación.',
  footer: 'Hecho con café, C#, IA y cantidades cuestionables de GitHub Copilot.',
  independent: 'Un sitio personal, no una publicación oficial de Microsoft.',
  source: 'Código de este sitio',
  artAlt: 'Bruno con StackChan, un pequeño robot de escritorio, en su espacio de trabajo.',
  artCaption: 'Bruno y StackChan, un proyecto real.',
  speakingPhotoAlt: 'Bruno hablando en el escenario de un evento AI Tour en Ottawa.',
  officialHeadshot: 'Retrato oficial',
  officialHeadshotAlt: 'Retrato oficial de Bruno Capuano.',
  podiumPhotoOne: 'Presentando desde el podio',
  podiumPhotoOneAlt: 'Bruno hablando desde un podio frente a una pantalla del evento.',
  podiumPhotoTwo: 'Presentando y gesticulando',
  podiumPhotoTwoAlt: 'Bruno hablando y gesticulando desde el podio durante un evento.',
  downloadHeadshot: 'Descargar retrato oficial',
  downloadPodiumOne: 'Descargar foto de charla 1',
  downloadPodiumTwo: 'Descargar foto de charla 2',
  photoDimensions: 'Original: {width} × {height} JPG, {size} MiB',
  organizerResources: 'Para organizadores de eventos',
  profileSummary:
    'Bruno comparte demos prácticas y experimentos de código abierto sobre IA, .NET, Azure y GitHub.',
  downloadKit: 'Descargar el Speaker Kit completo (ZIP)',
  kitContents:
    'Incluye tres fotografías oficiales y notas de uso. Los borradores de biografía extensos se están revisando de forma privada.',
  mediaRightsPending:
    'Son fotografías auténticas sin metadatos de ubicación. No se transfieren derechos de reutilización; confirma permisos y créditos antes de publicarlas.',
  eventContactNote:
    'Para consultar disponibilidad y detalles del evento, contacta a Bruno mediante su perfil público de LinkedIn. Se pueden agregar más grabaciones de charlas y un CV actualizado cuando estén disponibles.',
  communityPhotoTitle: 'Comunidad de desarrollo',
  communityPhotoText: 'Bruno en Buenos Aires Data Day, con el público en la sala.',
  runningPhotoTitle: 'Running en senderos',
  runningPhotoText: 'Bruno al llegar a la meta de una carrera de trail, con su medalla.',
  acePhotoTitle: 'Tiempo con Ace',
  acePhotoText: 'Un día tranquilo al aire libre con Ace.',
  winterTitle: 'Inviernos canadienses',
  winterText:
    'Corriendo en la nieve con Ace. Porque aparentemente correr no era suficientemente difícil.',
  winterPhotoAlt:
    'Bruno corriendo con Ace por un sendero cubierto de nieve en un paisaje invernal canadiense.',
  countriesTitle: 'Tres países. Un solo corazón.',
  countriesText:
    'He vivido en Argentina, España y Canadá. Tres países que forman parte de quien soy por igual. Distintos lugares, distintas etapas y un corazón repartido entre los tres.',
  upcomingTalks: 'Próximas charlas',
  streamsHeading: 'Próximos streams',
  streamsArchive: 'Streams y series',
  streamsEyebrow: 'Aprendemos en vivo. Construimos juntos.',
  streamsDescription:
    'Acompáñame online para explorar .NET, IA y un pequeño robot con grandes planes.',
  streamsTimezone: 'Todos los horarios confirmados usan la hora del Pacífico.',
  livestreamSeries: 'Serie en vivo',
  exploreSeries: 'Explora la serie',
  episode: 'Episodio',
  episodeResources: 'Recursos del episodio',
  sessionRegistration: 'Detalles e inscripción',
  watchSession: 'Ver la sesión',
  topicsPending: 'Los temas y las demos se compartirán cuando estén confirmados.',
  botStreamingDetails: 'En vivo por Microsoft Reactor, en inglés.',
  proposedEpisodes: 'Explora las sesiones propuestas',
  viewSessions: 'Ver sesiones',
  speakingHighlight: 'Charlas destacadas',
  sessionDetails: 'Detalles de las sesiones',
  officialSession: 'Ver en la agenda oficial',
  agendaSource: 'Horario: agenda oficial',
  talkStatus: { upcoming: 'Próximamente', live: 'En el horario previsto', past: 'Sesión pasada' },
  speakingSummary:
    'He dado charlas en Microsoft Frontier Tour y comparto series online sobre IA, .NET y un pequeño robot de escritorio.',
  aboutTitle: 'Desarrollador. Curioso por naturaleza.',
  aboutDescription:
    'Bruno Capuano es Cloud Advocate en GitHub / Microsoft, enfocado en agentes de IA, IA y .NET, y comparte trabajo práctico con comunidades de desarrollo.',
  storyHeading: 'Mi historia profesional',
  bio1: 'Mi trabajo acerca la IA y .NET a ejemplos prácticos para desarrolladores, con Azure y GitHub cuando aportan valor. Me gusta que el código acompañe a la idea para que cualquiera pueda explorar cómo funciona.',
  bio2: 'Comparto esos experimentos mediante proyectos de código abierto, artículos técnicos, charlas y conversaciones con comunidades de desarrollo. Lejos del teclado, aparecen un pequeño robot, un podcast en español y alguna salida por los senderos.',
  skills: 'Tecnologías con las que trabajo',
  expertise: [
    'IA y agentes',
    'C# y .NET',
    'Azure y desarrollo en la nube',
    'GitHub Copilot y herramientas de desarrollo',
    'Divulgación y comunidad de desarrollo',
  ],
  beyond: 'Más allá del código',
  beyondText:
    'Pequeños robots, experimentos con hardware, running y podcasting. No todos los proyectos necesitan un plan de negocio.',
  experience: 'Perfil profesional',
  experienceIntro:
    'Un resumen breve, con fuentes, del rol y el trabajo que se puede verificar hoy.',
  currentPosition: 'Rol actual',
  earlierCareerPending:
    'No incluyo otros puestos ni fechas hasta poder verificarlos. Todavía no hay un CV disponible para descargar.',
  verifyProfile: 'Ver perfil público',
  selectedWork: 'Trabajo destacado',
  selectedWorkIntro: 'Algunos proyectos públicos y lugares para explorar el trabajo directamente.',
  viewWork: 'Explorar este trabajo',
  projectsTitle: 'Crear para aprender. Compartir para ayudar.',
  projectsDescription: 'Repositorios reales, experimentos prácticos y trabajo en progreso.',
  projectsNote:
    'Esta selección es editorial, no un ranking de estrellas. Las descripciones reflejan los repositorios reales.',
  speakingTitle: 'Speaker Kit para organizadores de eventos',
  speakingDescription: 'Recursos para organizadores de eventos, en inglés y español.',
  titleLabel: 'Presentación profesional',
  professionalTitle:
    'Bruno Capuano, Cloud Advocate en GitHub / Microsoft. Agentes de IA, IA y .NET.',
  publicSpeakerBio:
    'Comparte demos prácticas y experimentos de código abierto sobre IA, .NET, Azure y GitHub.',
  copyTitle: 'Copiar presentación',
  copyDetails: 'Copiar datos del speaker',
  copyFallbackLabel: 'Texto para copiar',
  copied: 'Texto copiado.',
  copyFailed: 'El portapapeles no está disponible. Seleccioné el texto; cópialo con el teclado.',
  photos: 'Fotos y material gráfico',
  topics: 'Temas para conversar',
  topicsList: [
    'IA práctica y agentes',
    '.NET y C#',
    'Azure y desarrollo en la nube',
    'GitHub Copilot y herramientas de desarrollo',
  ],
  illustrations: 'Ilustraciones, no fotografías',
  illustrationText: 'Arte original del sitio, separado de las fotografías aprobadas para eventos.',
  resources: 'Código, artículos y conversaciones',
  resourcesText:
    'Explora los proyectos, el blog y el podcast. Confirma los materiales específicos de cada evento con Bruno a través de su perfil público.',
  connect: 'Conectar en LinkedIn',
  notFound: 'Esta página salió a tomar un café.',
  notFoundText: 'No encontramos esa página. Puedes volver a empezar desde el inicio.',
  back: 'Volver al inicio',
  robotLabel: 'Saludar al robot de escritorio',
  robotMessages: [
    'Curiosidad al cien por cien.',
    'El café cuenta como dependencia, ¿no?',
    'En mi pequeña máquina funciona.',
    'No son bugs. Son funciones sorpresa.',
  ],
  game: 'Jugar a Bug Invaders',
  gameTitle: 'Bug Invaders',
  gameIntro: 'Bugs detectados. Desplegando una pequeña nave.',
  gameInstructions:
    'Muévete con las flechas o A/D. Dispara con Espacio. En pantallas táctiles, usa los botones. Escape cierra el juego.',
  start: 'Iniciar / reiniciar',
  pause: 'Pausar',
  resume: 'Continuar',
  close: 'Cerrar juego',
  left: 'Mover a la izquierda',
  right: 'Mover a la derecha',
  fire: 'Disparar',
  score: 'Puntos',
  wave: 'Oleada',
  lives: 'Vidas',
  gameOver: 'Falló la compilación. Prueba otro despliegue.',
  gameAlternative: '¿Prefieres ir con calma?',
  fixBug: 'Corregir un bug',
  alternativeText:
    'Esta alternativa por turnos permite corregir bugs a tu ritmo. Cada corrección suma un punto, sin tiempo ni movimiento.',
  gameReady: 'Todo listo para empezar.',
  gamePaused: 'En pausa.',
  mainNavigation: 'Navegación principal',
  language: 'Idioma',
  technologies: 'Tecnologías',
  updated: 'Actualizado',
  snapshotRefreshed: 'Caché actualizada',
  snapshotUnrecorded: 'Datos en caché. Fecha de actualización no registrada.',
  channelPending: 'Canal pendiente de verificación.',
  robotPromo: 'pequeño robot, gran curiosidad',
  pageNotFound: 'página no encontrada',
  socialImageAlt:
    'Ilustración original de un robot amigable en un espacio de trabajo para desarrolladores.',
  deskRobotIllustrationAlt: 'Ilustración original de un robot de escritorio',
};

type DeepPartial<T> = T extends readonly (infer U)[]
  ? readonly DeepPartial<U>[]
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

function mergeMessages<T>(base: T, overrides: DeepPartial<T>): T {
  if (!base || typeof base !== 'object' || Array.isArray(base)) return overrides as T;
  const merged: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [key, value] of Object.entries(overrides as Record<string, unknown>)) {
    if (value === undefined) continue;
    const original = merged[key];
    merged[key] =
      value &&
      original &&
      typeof value === 'object' &&
      typeof original === 'object' &&
      !Array.isArray(value) &&
      !Array.isArray(original)
        ? mergeMessages(original, value)
        : value;
  }
  return merged as T;
}

const zh = mergeMessages(en, chineseMessages);
const fr = mergeMessages(en, frenchMessages);
const pt = mergeMessages(en, portugueseMessages);
export const translations: Record<Locale, typeof en> = { en, es, fr, pt, 'zh-CN': zh };
export const t = (locale: Locale) => translations[locale];
