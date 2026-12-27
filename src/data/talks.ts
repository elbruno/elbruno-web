export const foundrySeries = {
  title: '.NET + Foundry: Better Together',
  url: 'https://aka.ms/netfoundry-bt',
  verifiedOn: '2026-11-16',
  summary: {
    en: 'A biweekly live series with C# demos and practical explorations of Microsoft Foundry, on the .NET Channel and Microsoft Reactor.',
    es: 'Una serie en vivo cada dos semanas, con demos en C# y exploraciones prácticas de Microsoft Foundry, en .NET Channel y Microsoft Reactor.',
    fr: 'Une série en direct toutes les deux semaines avec des démos C# et des explorations pratiques de Microsoft Foundry.',
    pt: 'Uma série ao vivo quinzenal com demonstrações em C# e explorações práticas do Microsoft Foundry.',
    'zh-CN': '每两周一次的直播系列，通过 C# 演示和实践探索 Microsoft Foundry。',
  },
  sessions: [
    {
      episode: '04',
      start: '2026-12-03T17:00:00Z',
      end: '2026-12-03T18:00:00Z',
      url: 'https://developer.microsoft.com/en-us/reactor/events/27634/',
      resources: 'https://elbruno.github.io/NETFoundry-BetterTogether/episodes/04-2026-12-03/',
    },
  ],
} as const;

export const botSeries = {
  title: 'New Year, New Bot',
  url: 'https://aka.ms/newyearnewbot',
  verifiedOn: '2026-11-16',
  summary: {
    en: 'Three sessions, one tiny desk robot: from StackChan hardware to a .NET backend and an AI companion.',
    es: 'Tres sesiones y un pequeño robot de escritorio: de StackChan a un backend .NET y un compañero con IA.',
    fr: 'Trois sessions et un petit robot de bureau : de StackChan à un backend .NET et un compagnon IA.',
    pt: 'Três sessões e um pequeno robô de mesa: do StackChan a um backend .NET e um companheiro de IA.',
    'zh-CN': '三场活动、一台小桌面机器人：从 StackChan 硬件到 .NET 后端和 AI 伙伴。',
  },
  sessions: [
    {
      title: 'Bring Your AI Desk Robot to Life',
      start: '2026-11-24T18:00:00Z',
      end: '2026-11-24T19:00:00Z',
      url: 'https://aka.ms/newyearnewbot/1',
    },
    {
      title: 'Build Its AI Brain with .NET and Aspire',
      start: '2026-12-01T18:00:00Z',
      end: '2026-12-01T19:00:00Z',
      url: 'https://aka.ms/newyearnewbot/2',
    },
    {
      title: 'Give Your Bot an Agentic Brain',
      start: '2026-12-08T18:00:00Z',
      end: '2026-12-08T19:00:00Z',
      url: 'https://aka.ms/newyearnewbot/3',
    },
  ],
} as const;

export function talkTime(value: string) {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: 'America/Los_Angeles',
  }).format(new Date(value));
}
