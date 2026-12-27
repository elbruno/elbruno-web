import type { Locale } from '../i18n';

type CuratedPackage = {
  packageId: string;
  category: 'ai' | 'dotnet' | 'tooling';
  featured: boolean;
  repositoryUrl: string;
  description: Record<Locale, string>;
};

export const packageSources = {
  dashboard: 'https://elbruno.github.io/nuget-repo-dashboard/',
  nuget: 'https://elbruno.github.io/nuget-repo-dashboard/data/data.nuget.json',
  repositories: 'https://elbruno.github.io/nuget-repo-dashboard/data/data.repositories.json',
} as const;

// Editorial order, not a download ranking. Associations are checked against both source payloads.
export const curatedPackages: readonly CuratedPackage[] = [
  {
    packageId: 'ElBruno.LocalEmbeddings',
    category: 'ai',
    featured: true,
    repositoryUrl: 'https://github.com/elbruno/elbruno.localembeddings',
    description: {
      en: 'Generate embeddings locally in .NET with ONNX Runtime and Microsoft.Extensions.AI.',
      es: 'Genera embeddings de forma local en .NET con ONNX Runtime y Microsoft.Extensions.AI.',
      fr: 'Générez des embeddings localement en .NET avec ONNX Runtime et Microsoft.Extensions.AI.',
      pt: 'Gere embeddings localmente em .NET com ONNX Runtime e Microsoft.Extensions.AI.',
      'zh-CN': '使用 ONNX Runtime 和 Microsoft.Extensions.AI 在 .NET 中本地生成嵌入。',
    },
  },
  {
    packageId: 'ElBruno.LocalLLMs',
    category: 'ai',
    featured: true,
    repositoryUrl: 'https://github.com/elbruno/ElBruno.LocalLLMs',
    description: {
      en: 'Run local LLM chat completions through IChatClient with ONNX Runtime GenAI.',
      es: 'Ejecuta conversaciones con LLM locales mediante IChatClient y ONNX Runtime GenAI.',
      fr: 'Exécutez des conversations avec des LLM locaux via IChatClient et ONNX Runtime GenAI.',
      pt: 'Execute conversas com LLMs locais por meio do IChatClient e do ONNX Runtime GenAI.',
      'zh-CN': '通过 IChatClient 和 ONNX Runtime GenAI 运行本地 LLM 对话。',
    },
  },
  {
    packageId: 'ElBruno.Text2Image',
    category: 'ai',
    featured: true,
    repositoryUrl: 'https://github.com/elbruno/ElBruno.Text2Image',
    description: {
      en: 'Generate images from text in .NET using local Stable Diffusion models and ONNX Runtime.',
      es: 'Genera imágenes a partir de texto en .NET con modelos locales de Stable Diffusion y ONNX Runtime.',
      fr: 'Générez des images à partir de texte en .NET avec Stable Diffusion local et ONNX Runtime.',
      pt: 'Gere imagens a partir de texto em .NET com modelos locais Stable Diffusion e ONNX Runtime.',
      'zh-CN': '在 .NET 中使用本地 Stable Diffusion 模型和 ONNX Runtime 根据文本生成图像。',
    },
  },
  {
    packageId: 'ElBruno.MarkItDotNet',
    category: 'ai',
    featured: false,
    repositoryUrl: 'https://github.com/elbruno/ElBruno.MarkItDotNet',
    description: {
      en: 'Convert documents to Markdown for AI pipelines, documentation and developer tools.',
      es: 'Convierte documentos a Markdown para flujos de IA, documentación y herramientas de desarrollo.',
      fr: 'Convertissez des documents en Markdown pour les pipelines IA, la documentation et les outils de développement.',
      pt: 'Converta documentos para Markdown em pipelines de IA, documentação e ferramentas de desenvolvimento.',
      'zh-CN': '将文档转换为 Markdown，用于 AI 流程、文档和开发者工具。',
    },
  },
  {
    packageId: 'ElBruno.HuggingFace.Downloader',
    category: 'tooling',
    featured: false,
    repositoryUrl: 'https://github.com/elbruno/ElBruno.HuggingFace.Downloader',
    description: {
      en: 'Download models and other files from Hugging Face Hub with caching and progress reporting.',
      es: 'Descarga modelos y otros archivos de Hugging Face Hub con caché e información de progreso.',
      fr: 'Téléchargez des modèles et fichiers depuis Hugging Face Hub avec cache et suivi de progression.',
      pt: 'Baixe modelos e outros arquivos do Hugging Face Hub com cache e indicação de progresso.',
      'zh-CN': '从 Hugging Face Hub 下载模型和其他文件，并提供缓存与进度报告。',
    },
  },
  {
    packageId: 'ElBruno.Speech.Abstractions',
    category: 'dotnet',
    featured: false,
    repositoryUrl: 'https://github.com/elbruno/ElBruno.Speech',
    description: {
      en: 'Audio types, provider contracts and session interfaces for the ElBruno.Speech runtime.',
      es: 'Tipos de audio, contratos de proveedores e interfaces de sesión para ElBruno.Speech.',
      fr: 'Types audio, contrats de fournisseurs et interfaces de session pour le runtime ElBruno.Speech.',
      pt: 'Tipos de áudio, contratos de provedores e interfaces de sessão para o runtime ElBruno.Speech.',
      'zh-CN': 'ElBruno.Speech 运行时的音频类型、提供程序契约和会话接口。',
    },
  },
];

export const packageUrl = (packageId: string) =>
  `https://www.nuget.org/packages/${encodeURIComponent(packageId)}`;
