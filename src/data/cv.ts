import type { Locale } from '../i18n';

type LocalizedText = Record<Locale, string>;

export const careerEntries = [
  {
    verified: true,
    organization: 'GitHub / Microsoft',
    role: {
      en: 'Cloud Advocate',
      es: 'Cloud Advocate',
      fr: 'Cloud Advocate',
      pt: 'Cloud Advocate',
      'zh-CN': '云倡导者',
    } satisfies LocalizedText,
    period: null,
    summary: {
      en: 'Focuses on AI Agents, AI and .NET, working with Azure, GitHub and developer communities.',
      es: 'Enfocado en agentes de IA, IA y .NET, con trabajo en Azure, GitHub y comunidades de desarrollo.',
      fr: 'Spécialisé en agents IA, IA et .NET, avec Azure, GitHub et les communautés de développeurs.',
      pt: 'Com foco em agentes de IA, IA e .NET, trabalhando com Azure, GitHub e comunidades de desenvolvedores.',
      'zh-CN': '专注于 AI 智能体、人工智能和 .NET，致力于 Azure、GitHub 与开发者社区。',
    } satisfies LocalizedText,
    source: 'https://www.linkedin.com/in/elbruno/',
  },
] as const;

export const selectedWork = [
  {
    name: 'New Year New Bot',
    type: {
      en: 'Open-source project',
      es: 'Proyecto de código abierto',
      fr: 'Projet open source',
      pt: 'Projeto de código aberto',
      'zh-CN': '开源项目',
    } satisfies LocalizedText,
    description: {
      en: 'An AI desk-companion experiment built with M5Stack StackChan and .NET.',
      es: 'Un experimento de compañero de escritorio con IA, M5Stack StackChan y .NET.',
      fr: 'Un compagnon de bureau IA créé avec M5Stack StackChan et .NET.',
      pt: 'Um companheiro de mesa com IA criado com M5Stack StackChan e .NET.',
      'zh-CN': '使用 M5Stack StackChan 和 .NET 构建的 AI 桌面伙伴。',
    } satisfies LocalizedText,
    href: 'https://github.com/elbruno/new-year-new-bot',
  },
  {
    name: 'PromptDot',
    type: {
      en: 'Open-source project',
      es: 'Proyecto de código abierto',
      fr: 'Projet open source',
      pt: 'Projeto de código aberto',
      'zh-CN': '开源项目',
    } satisfies LocalizedText,
    description: {
      en: 'A small, local-first desktop teleprompter designed to sit below a webcam.',
      es: 'Un pequeño teleprompter de escritorio, local y pensado para usar debajo de una cámara.',
      fr: 'Un petit prompteur de bureau local, conçu pour se placer sous une webcam.',
      pt: 'Um teleprompter de mesa pequeno, local e feito para ficar sob uma webcam.',
      'zh-CN': '一款小巧的本地桌面提词器，设计用于放在网络摄像头下方。',
    } satisfies LocalizedText,
    href: 'https://github.com/elbruno/PromptDot',
  },
  {
    name: 'No Tiene Nombre',
    type: {
      en: 'Spanish-language podcast',
      es: 'Podcast en español',
      fr: 'Podcast en espagnol',
      pt: 'Podcast em espanhol',
      'zh-CN': '西班牙语播客',
    } satisfies LocalizedText,
    description: {
      en: 'Conversations about AI and technology.',
      es: 'Conversaciones sobre IA y tecnología.',
      fr: 'Conversations autour de l’IA et de la technologie.',
      pt: 'Conversas sobre IA e tecnologia.',
      'zh-CN': '关于人工智能与技术的对话。',
    } satisfies LocalizedText,
    href: 'https://notienenombre.com/',
  },
  {
    name: 'elbruno.com',
    type: {
      en: 'Writing',
      es: 'Artículos',
      fr: 'Articles',
      pt: 'Artigos',
      'zh-CN': '文章',
    } satisfies LocalizedText,
    description: {
      en: 'Technical notes and articles shared on Bruno’s blog.',
      es: 'Notas técnicas y artículos publicados en el blog de Bruno.',
      fr: 'Notes techniques et articles publiés sur le blog de Bruno.',
      pt: 'Notas técnicas e artigos publicados no blog do Bruno.',
      'zh-CN': 'Bruno 在博客上分享的技术笔记和文章。',
    } satisfies LocalizedText,
    href: 'https://elbruno.com/',
  },
] as const;
