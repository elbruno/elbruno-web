import type { Locale } from '../i18n';

type StoryText = { title: string; caption: string; alt: string };
export interface HeroStory {
  id: string;
  src: string;
  srcset?: string;
  width: number;
  height: number;
  fit: 'cover' | 'contain';
  objectPosition?: string;
  backgroundMode?: 'photo' | 'none';
  href?: string;
  text: Record<Locale, StoryText>;
}

export const heroStories: HeroStory[] = [
  {
    id: 'maker',
    src: '/assets/photos/hero-stackchan-960.webp',
    srcset:
      '/assets/photos/hero-stackchan-960.webp 960w, /assets/photos/hero-stackchan-1280.webp 1280w',
    width: 1280,
    height: 960,
    fit: 'cover',
    objectPosition: '50% 40%',
    text: {
      en: {
        title: 'The maker 🤖',
        caption: 'Building tiny robots, exploring AI agents, and sometimes creating new bugs.',
        alt: 'Bruno holding StackChan, a small desktop robot, in his home workspace.',
      },
      es: {
        title: 'El maker 🤖',
        caption: 'Robots pequeños, agentes de IA y, de vez en cuando, bugs nuevos.',
        alt: 'Bruno con StackChan, un pequeño robot de escritorio, en su espacio de trabajo.',
      },
      'zh-CN': {
        title: '创客 🤖',
        caption: '制作小机器人、探索 AI 智能体，偶尔也创造新的 Bug。',
        alt: 'Bruno 在家中的工作空间里拿着小型桌面机器人 StackChan。',
      },
      fr: {
        title: 'Le maker 🤖',
        caption:
          'Construire de petits robots, explorer les agents IA et parfois créer de nouveaux bugs.',
        alt: 'Bruno tient StackChan, un petit robot de bureau, dans son espace de travail.',
      },
      pt: {
        title: 'O maker 🤖',
        caption: 'Criando pequenos robôs, explorando agentes de IA e, às vezes, novos bugs.',
        alt: 'Bruno segurando StackChan, um pequeno robô de mesa, em seu espaço de trabalho.',
      },
    },
  },
  {
    id: 'swarm',
    src: '/assets/illustration/project-swarm-hero.webp',
    width: 960,
    height: 504,
    fit: 'cover',
    href: 'https://elbruno.github.io/ElBruno.MAF.Swarm/',
    text: {
      en: {
        title: 'Building Agent Swarm 🐝',
        caption: 'My latest project: AI agents collaborating through a shared Blackboard.',
        alt: 'Illustration of four bee agents working together around a shared board.',
      },
      es: {
        title: 'Creando Agent Swarm 🐝',
        caption:
          'Mi proyecto más reciente: agentes de IA que colaboran en un Blackboard compartido.',
        alt: 'Ilustración de cuatro agentes abeja colaborando alrededor de un tablero compartido.',
      },
      'zh-CN': {
        title: '构建 Agent Swarm 🐝',
        caption: '我的最新项目：通过共享 Blackboard 协作的 AI 智能体。',
        alt: '四个蜜蜂智能体围绕共享黑板协作的插画。',
      },
      fr: {
        title: 'Créer Agent Swarm 🐝',
        caption: 'Mon dernier projet : des agents IA qui collaborent sur un tableau partagé.',
        alt: 'Illustration de quatre agents abeilles qui collaborent autour d’un tableau partagé.',
      },
      pt: {
        title: 'Criando o Agent Swarm 🐝',
        caption:
          'Meu projeto mais recente: agentes de IA colaborando em um Blackboard compartilhado.',
        alt: 'Ilustração de quatro agentes abelhas colaborando em torno de um quadro compartilhado.',
      },
    },
  },
  {
    id: 'speaker',
    src: '/images/hero/hero-speaker-new-york-960.webp',
    srcset:
      '/images/hero/hero-speaker-new-york-960.webp 960w, /images/hero/hero-speaker-new-york-1280.webp 1280w',
    width: 1280,
    height: 960,
    fit: 'contain',
    backgroundMode: 'photo',
    text: {
      en: {
        title: 'The speaker 🎤',
        caption: 'Sometimes I leave my agents and Visual Studio and talk to humans.',
        alt: 'Bruno taking a selfie with the audience at AI Tour New York.',
      },
      es: {
        title: 'El speaker 🎤',
        caption: 'A veces dejo a mis agentes y Visual Studio para hablar con humanos.',
        alt: 'Bruno haciéndose una selfie con el público en AI Tour New York.',
      },
      'zh-CN': {
        title: '演讲者 🎤',
        caption: '有时我会离开智能体和 Visual Studio，去和大家交流。',
        alt: 'Bruno 在 AI Tour 纽约站与观众自拍。',
      },
      fr: {
        title: 'Le conférencier 🎤',
        caption: 'Parfois, je quitte mes agents et Visual Studio pour rencontrer des humains.',
        alt: 'Bruno prend un selfie avec le public à AI Tour New York.',
      },
      pt: {
        title: 'O palestrante 🎤',
        caption: 'Às vezes deixo meus agentes e o Visual Studio para conversar com pessoas.',
        alt: 'Bruno tirando uma selfie com o público no AI Tour New York.',
      },
    },
  },
  {
    id: 'developer',
    src: '/assets/illustration/developer-workspace.svg',
    width: 760,
    height: 600,
    fit: 'contain',
    backgroundMode: 'none',
    text: {
      en: {
        title: 'The developer 💻',
        caption: 'AI agents, C# and .NET. From first experiments to working demos.',
        alt: 'Original illustration of a robot beside a laptop with stylized code, not a screenshot.',
      },
      es: {
        title: 'El developer 💻',
        caption:
          'Agentes de IA, C# y .NET. De los primeros experimentos a las demos que funcionan.',
        alt: 'Ilustración original de un robot junto a una portátil con código estilizado, no una captura.',
      },
      'zh-CN': {
        title: '开发者 💻',
        caption: 'AI 智能体、C# 和 .NET。从最初的实验到可运行的演示。',
        alt: '机器人在笔记本电脑旁查看风格化代码的原创插画，并非屏幕截图。',
      },
      fr: {
        title: 'Le développeur 💻',
        caption: 'Agents IA, C# et .NET. Des premières expériences aux démos fonctionnelles.',
        alt: 'Illustration originale d’un robot devant un ordinateur avec du code stylisé, pas une capture.',
      },
      pt: {
        title: 'O desenvolvedor 💻',
        caption: 'Agentes de IA, C# e .NET. Dos primeiros experimentos a demonstrações funcionais.',
        alt: 'Ilustração original de um robô ao lado de um laptop com código estilizado, não uma captura.',
      },
    },
  },
  {
    id: 'winter',
    src: '/images/personal/canadian-winters-908.webp',
    srcset:
      '/images/personal/canadian-winters-600.webp 600w, /images/personal/canadian-winters-908.webp 908w',
    width: 908,
    height: 302,
    fit: 'contain',
    backgroundMode: 'photo',
    text: {
      en: {
        title: 'Canadian winters ❄️',
        caption: "Running in the snow with Ace. Apparently running wasn't hard enough.",
        alt: 'Bruno and Ace running along a snow-covered trail, both visible in the winter landscape.',
      },
      es: {
        title: 'Inviernos canadienses ❄️',
        caption: 'Corriendo en la nieve con Ace. Parece que correr no era suficientemente difícil.',
        alt: 'Bruno y Ace corriendo por un sendero nevado, ambos visibles en el paisaje invernal.',
      },
      'zh-CN': {
        title: '加拿大的冬天 ❄️',
        caption: '和 Ace 在雪地里跑步。看来跑步还不够有挑战。',
        alt: 'Bruno 和 Ace 在加拿大冬日的积雪小径上奔跑。',
      },
      fr: {
        title: 'Les hivers canadiens ❄️',
        caption: 'Courir dans la neige avec Ace. Comme si courir ne suffisait pas.',
        alt: 'Bruno et Ace courent sur un sentier enneigé dans un paysage hivernal canadien.',
      },
      pt: {
        title: 'Invernos canadenses ❄️',
        caption: 'Correndo na neve com Ace. Como se correr não fosse difícil o bastante.',
        alt: 'Bruno e Ace correndo por uma trilha coberta de neve no inverno canadense.',
      },
    },
  },
  {
    id: 'runner',
    src: '/assets/photos/about-ultra-run-600.webp',
    srcset:
      '/assets/photos/about-ultra-run-600.webp 600w, /assets/photos/about-ultra-run-900.webp 900w',
    width: 600,
    height: 800,
    fit: 'contain',
    backgroundMode: 'photo',
    text: {
      en: {
        title: 'The runner 🏃',
        caption: '50K on the trails. Some debugging sessions still feel longer.',
        alt: 'Bruno holding his medal at the 50K trail running finish, with the finish arch visible.',
      },
      es: {
        title: 'El runner 🏃',
        caption: '50K por senderos. Algunas sesiones de debugging se sienten más largas.',
        alt: 'Bruno con su medalla en la meta de los 50K de trail, con el arco de llegada visible.',
      },
      'zh-CN': {
        title: '越野跑者 🏃',
        caption: '在山径上跑了 50 公里。有些调试会更久。',
        alt: 'Bruno 在 50 公里越野跑终点手持奖牌，背景可见终点门。',
      },
      fr: {
        title: 'Le coureur 🏃',
        caption: '50 km sur les sentiers. Certaines séances de débogage semblent plus longues.',
        alt: 'Bruno tient sa médaille à l’arrivée du trail de 50 km, sous l’arche.',
      },
      pt: {
        title: 'O corredor 🏃',
        caption: '50 km pelas trilhas. Algumas sessões de depuração parecem mais longas.',
        alt: 'Bruno segurando a medalha na chegada dos 50 km de trilha, com o pórtico ao fundo.',
      },
    },
  },
  {
    id: 'traveler',
    src: '/images/hero/hero-bus-480.webp',
    srcset: '/images/hero/hero-bus-480.webp 480w, /images/hero/hero-bus-900.webp 900w',
    width: 480,
    height: 640,
    fit: 'contain',
    backgroundMode: 'photo',
    text: {
      en: {
        title: 'The traveler 🚌',
        caption: 'Booked a conference trip. Somehow got the VIP bus. All to myself.',
        alt: 'Bruno alone inside a bus, with rows of empty seats behind him.',
      },
      es: {
        title: 'El viajero 🚌',
        caption: 'Viajé para una conferencia y me tocó el autobús VIP. ¡Para mí solo!',
        alt: 'Bruno solo en un autobús, con filas de asientos vacíos detrás.',
      },
      'zh-CN': {
        title: '旅行者 🚌',
        caption: '去参加会议，结果独自坐上了 VIP 巴士。',
        alt: 'Bruno 独自在巴士内，身后是一排排空座位。',
      },
      fr: {
        title: 'Le voyageur 🚌',
        caption: 'Parti pour une conférence, j’ai eu le bus VIP rien que pour moi.',
        alt: 'Bruno seul dans un bus, avec des rangées de sièges vides derrière lui.',
      },
      pt: {
        title: 'O viajante 🚌',
        caption: 'Viajei para uma conferência e ganhei um ônibus VIP só para mim.',
        alt: 'Bruno sozinho em um ônibus, com fileiras de assentos vazios atrás dele.',
      },
    },
  },
];

export const carouselText = {
  en: {
    label: 'Seven stories about Bruno',
    carousel: 'carousel',
    slide: 'slide',
    previous: 'Previous story',
    next: 'Next story',
    pause: 'Pause stories',
    play: 'Play stories',
    reduced: 'Autoplay off',
    reducedLabel: 'Automatic rotation is disabled for reduced motion',
    show: 'Show story',
    of: 'of',
    unavailable: 'This story image could not load. The current story is still available.',
    fallback: 'Photo unavailable. Bruno builds with AI agents, C# and .NET.',
  },
  es: {
    label: 'Siete historias de Bruno',
    carousel: 'carrusel',
    slide: 'diapositiva',
    previous: 'Historia anterior',
    next: 'Siguiente historia',
    pause: 'Pausar historias',
    play: 'Reproducir historias',
    reduced: 'Sin reproducción',
    reducedLabel: 'La rotación automática está desactivada para reducir el movimiento',
    show: 'Mostrar historia',
    of: 'de',
    unavailable: 'No se pudo cargar esta imagen. La historia actual sigue disponible.',
    fallback: 'Foto no disponible. Bruno crea con agentes de IA, C# y .NET.',
  },
  'zh-CN': {
    label: 'Bruno 的七个故事',
    carousel: '轮播',
    slide: '幻灯片',
    previous: '上一个故事',
    next: '下一个故事',
    pause: '暂停故事轮播',
    play: '播放故事',
    reduced: '自动播放已关闭',
    reducedLabel: '已为减少动态效果关闭自动轮播',
    show: '显示故事',
    of: '/',
    unavailable: '此故事图片无法加载，当前故事仍可查看。',
    fallback: '照片不可用。Bruno 使用 AI 智能体、C# 和 .NET 构建项目。',
  },
  fr: {
    label: 'Les sept histoires de Bruno',
    carousel: 'carrousel',
    slide: 'diapositive',
    previous: 'Histoire précédente',
    next: 'Histoire suivante',
    pause: 'Mettre les histoires en pause',
    play: 'Lire les histoires',
    reduced: 'Lecture automatique désactivée',
    reducedLabel: 'La rotation automatique est désactivée pour réduire les animations',
    show: 'Afficher l’histoire',
    of: 'sur',
    unavailable: 'Cette image ne peut pas être chargée. L’histoire reste disponible.',
    fallback: 'Photo indisponible. Bruno crée avec des agents IA, C# et .NET.',
  },
  pt: {
    label: 'Sete histórias sobre Bruno',
    carousel: 'carrossel',
    slide: 'slide',
    previous: 'História anterior',
    next: 'Próxima história',
    pause: 'Pausar histórias',
    play: 'Reproduzir histórias',
    reduced: 'Reprodução automática desativada',
    reducedLabel: 'A rotação automática está desativada para reduzir movimentos',
    show: 'Mostrar história',
    of: 'de',
    unavailable: 'Não foi possível carregar esta imagem. A história continua disponível.',
    fallback: 'Foto indisponível. Bruno cria com agentes de IA, C# e .NET.',
  },
} satisfies Record<Locale, Record<string, string>>;
