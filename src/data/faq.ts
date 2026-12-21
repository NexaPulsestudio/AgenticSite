export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-agentic',
    question: 'What is Agentic Systems?',
    answer: [
      'Agentic Systems is a Windows desktop application for autonomous software development. It brings together coordinated AI agents, file and terminal development tools, multimodal inspection, and reusable skills inside a single workspace.',
    ],
  },
  {
    id: 'what-does-agentic-do',
    question: 'What does Agentic do?',
    answer: [
      'You provide a software development objective, and Agentic analyses the task, plans steps across specialized agents, inspects and edits project files, runs approved build or test commands, and reviews the resulting work for your inspection.',
    ],
  },
  {
    id: 'run-locally',
    question: 'Does Agentic run locally?',
    answer: [
      'Yes. The Agentic Systems desktop application runs locally on your Windows machine and operates directly on your local project folders. Depending on the AI model provider you configure, model inference requests may be sent over HTTPS to that provider.',
    ],
  },
  {
    id: 'supported-os',
    question: 'What operating systems are supported?',
    answer: [
      'Agentic Systems currently targets 64-bit Windows 10 and Windows 11. The planned distribution formats are a standard Windows Installer and a standalone Windows Portable package, but no public desktop download has been published yet.',
    ],
  },
  {
    id: 'programming-experience',
    question: 'Do I need programming experience?',
    answer: [
      'You can describe objectives in plain language without writing every line of code yourself. However, basic familiarity with project folders, reviewing changes, and verifying software behaviour helps you guide tasks effectively and inspect results with confidence.',
    ],
  },
  {
    id: 'ai-providers',
    question: 'How do AI providers work?',
    answer: [
      'Agentic connects to the AI provider you configure in settings. You supply your own provider credentials or compatible endpoint, giving you control over which models power planning, code editing, and multimodal analysis.',
    ],
  },
  {
    id: 'multimodal-support',
    question: 'Does Agentic support images, videos and audio?',
    answer: [
      'Agentic supports image inspection, video analysis using ordered frames and timestamps, and audio inputs. Actual processing depends on the configured model provider; video frame extraction also requires FFmpeg on the Windows machine.',
    ],
  },
  {
    id: 'modify-project-files',
    question: 'Can agents modify project files?',
    answer: [
      'Yes. Within the project directory you open or create in Agentic, agents can read files, create new files, and modify existing source files to complete assigned development tasks.',
    ],
  },
  {
    id: 'permissions-controlled',
    question: 'How are permissions controlled?',
    answer: [
      'Agentic scopes file tools to the active workspace and governs command execution and sensitive actions through explicit permission settings. You can inspect activity logs and require approval before commands run.',
    ],
  },
  {
    id: 'how-to-update',
    question: 'How do I update Agentic?',
    answer: [
      'No public desktop release has been published yet. When a verified release becomes available, this website will list its version, release notes, supported download files, and available checksums.',
    ],
  },
];
