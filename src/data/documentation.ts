import type { DocArticle, DocCategory } from '../utils/docsSearch';

export const DOC_CATEGORIES: DocCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description:
      'Learn what Agentic Systems does, verify Windows compatibility, and complete your first workspace setup.',
  },
  {
    id: 'using-agentic',
    title: 'Using Agentic',
    description:
      'Navigate the dashboard, create projects, assign objectives, and observe execution in real time.',
  },
  {
    id: 'agents',
    title: 'Agents',
    description:
      'Understand specialized agent roles, multi-agent coordination, task states, and lifecycle controls.',
  },
  {
    id: 'tools-permissions',
    title: 'Tools and Permissions',
    description:
      'Control how agents inspect files, run commands, manage dependencies, use Git, and stay within boundaries.',
  },
  {
    id: 'multimodal',
    title: 'Multimodal Capabilities',
    description:
      'Work with images, frame-by-frame video sequences with timestamps, and audio inputs.',
  },
  {
    id: 'skills',
    title: 'Skills',
    description:
      'Extend Agentic with reusable skill packages, supporting instructions, dependencies, and scripts.',
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    description:
      'Diagnose installation, AI provider configuration, runtime behaviour, and permission issues.',
  },
];

export const DOC_ARTICLES: DocArticle[] = [
  // 1. Getting Started
  {
    slug: 'introduction-to-agentic',
    title: 'Introduction to Agentic',
    categoryId: 'getting-started',
    categoryTitle: 'Getting Started',
    summary:
      'Understand what Agentic Systems is, how autonomous software development works on your desktop, and what you remain in control of.',
    sections: [
      {
        heading: 'What Agentic Systems provides',
        paragraphs: [
          'Agentic Systems is a Windows desktop application for planning, building, testing, debugging, and reviewing software projects with an autonomous team of AI agents.',
          'Rather than acting as a single chat window that only suggests code snippets, Agentic provides a shared execution environment where agents can inspect project directories, read and modify files, run approved commands, verify results, and report progress.',
        ],
      },
      {
        heading: 'Designed around visibility and control',
        paragraphs: [
          'Every project keeps you in the loop. You define the development objective, choose which workspace directory Agentic may access, configure your preferred AI provider, and inspect logs, file changes, and test outputs as agents work.',
        ],
        bullets: [
          'Local Windows workspace execution with explicit project boundaries',
          'Multi-agent coordination across planning, coding, testing, debugging, and review',
          'Support for multimodal inputs including images, video timestamps, and audio',
          'Extensible skill packages for repeatable workflows and domain tools',
        ],
      },
    ],
  },
  {
    slug: 'system-requirements',
    title: 'System requirements',
    categoryId: 'getting-started',
    categoryTitle: 'Getting Started',
    summary:
      'Hardware, operating system, storage, and connectivity requirements for running Agentic Systems on Windows.',
    sections: [
      {
        heading: 'Supported Windows versions',
        paragraphs: [
          'Agentic Systems is built for 64-bit Windows desktop environments. Both the guided Windows Installer and the standalone Windows Portable package target the same system baseline.',
        ],
        bullets: [
          'Operating system: Windows 10 (64-bit, version 1909 or later) or Windows 11 (64-bit)',
          'Processor: 64-bit multi-core CPU (x64)',
          'Memory: 8 GB RAM minimum; 16 GB RAM recommended for larger multi-agent projects',
          'Disk space: At least 2 GB free space for the application and workspace caches',
        ],
      },
      {
        heading: 'Connectivity and AI providers',
        paragraphs: [
          'While Agentic runs locally on your Windows machine and operates directly on your local files, AI reasoning depends on the AI provider you configure. Cloud-based model providers require an active internet connection and valid provider credentials.',
        ],
      },
    ],
  },
  {
    slug: 'downloading-and-installation',
    title: 'Downloading and installation',
    categoryId: 'getting-started',
    categoryTitle: 'Getting Started',
    summary:
      'Choose between the Windows Installer and Windows Portable distribution formats and verify your download.',
    sections: [
      {
        heading: 'Two Windows distribution formats',
        paragraphs: [
          'Once a release is published on GitHub Releases, Agentic Systems provides two Windows formats so you can pick the option that matches your environment.',
        ],
        bullets: [
          'Windows Installer (.exe / .msi): Guides you through installation, registers Start Menu shortcuts, configures application associations, and integrates cleanly with Windows Apps & Features for uninstalling.',
          'Windows Portable (.zip / standalone): Extracts directly to a folder you choose and runs without modifying system-wide registry entries or requiring administrator installation.',
        ],
      },
      {
        heading: 'No developer toolchain required to install',
        paragraphs: [
          'End users do not need to clone source repositories, install Node.js, or run terminal build scripts to install Agentic Systems. Download the verified asset from the official Download page or GitHub Releases, verify its SHA-256 checksum if required by your security policy, and launch the application.',
        ],
        note: 'If a Windows release has not yet been published in the GitHub repository, the Download page displays the current release status rather than offering an unverified build.',
      },
    ],
  },
  {
    slug: 'first-launch',
    title: 'First launch',
    categoryId: 'getting-started',
    categoryTitle: 'Getting Started',
    summary:
      'What happens the first time you open Agentic Systems and how to inspect the Overview screen.',
    sections: [
      {
        heading: 'Initial workspace state',
        paragraphs: [
          'When you launch Agentic Systems for the first time, the application opens to the Overview view. Before you create a project or spawn agents, metrics such as Active agents, Open tasks, Tokens, and Failed tasks start at zero and no agents are running.',
        ],
      },
      {
        heading: 'Checking your environment',
        paragraphs: [
          'From the main navigation, you can move between the Overview summary, Workforce view, project workspaces, and application configuration. Confirm your AI provider connection before starting your first development objective.',
        ],
      },
    ],
  },
  {
    slug: 'initial-configuration',
    title: 'Initial configuration',
    categoryId: 'getting-started',
    categoryTitle: 'Getting Started',
    summary:
      'Configure your AI model provider, default workspace folder, and tool permission preferences.',
    sections: [
      {
        heading: 'AI provider setup',
        paragraphs: [
          'Agentic delegates planning, code generation, and review to the AI provider configured in your settings. Enter your provider credentials or select your configured endpoint so agents can process objectives.',
        ],
      },
      {
        heading: 'Workspace and permission defaults',
        paragraphs: [
          'Select a dedicated root folder for projects you create or open in Agentic. Review your default permission rules for file edits and terminal commands so you decide whether commands run automatically or prompt for approval.',
        ],
      },
    ],
  },

  // 2. Using Agentic
  {
    slug: 'understanding-the-dashboard',
    title: 'Understanding the dashboard',
    categoryId: 'using-agentic',
    categoryTitle: 'Using Agentic',
    summary:
      'A tour of the Overview metrics, Workforce panel, task lists, and activity logs.',
    sections: [
      {
        heading: 'Overview indicators',
        paragraphs: [
          'The Overview screen presents four core counters so you can gauge workspace state at a glance: Active agents (with idle count), Open tasks (with completed count), Tokens (with request count), and Failed tasks (with blocked count).',
        ],
      },
      {
        heading: 'Workforce section',
        paragraphs: [
          'Directly below the summary counters, the Workforce section shows currently running agents or indicates when no active agents are running. Use the Spawn agent action or Open Workforce link to inspect individual agent assignments and execution state.',
        ],
      },
    ],
  },
  {
    slug: 'creating-projects',
    title: 'Creating projects',
    categoryId: 'using-agentic',
    categoryTitle: 'Using Agentic',
    summary:
      'Start a new software project from scratch or point Agentic to an existing local folder.',
    sections: [
      {
        heading: 'New or existing directories',
        paragraphs: [
          'You can create an empty project directory for Agentic to scaffold from your objective, or open an existing codebase on your machine. Agentic scopes file inspection and editing tools to the selected project root.',
        ],
      },
      {
        heading: 'Project context',
        paragraphs: [
          'When opening an existing project, agents inspect directory structure, dependency manifests, and configuration files to understand the language, framework, and existing test setup before making changes.',
        ],
      },
    ],
  },
  {
    slug: 'starting-development-tasks',
    title: 'Starting development tasks',
    categoryId: 'using-agentic',
    categoryTitle: 'Using Agentic',
    summary:
      'Write clear development objectives and launch autonomous task execution.',
    sections: [
      {
        heading: 'Describing an objective',
        paragraphs: [
          'Start a task by stating the outcome you want in plain language—such as adding a feature, fixing a failing test, or refactoring a module. You can also attach reference images, screenshots, video clips, or audio recordings when relevant.',
        ],
        bullets: [
          'Specify the goal and expected behaviour clearly',
          'Mention constraints such as target framework or compatibility requirements',
          'Attach visual or media references if the task involves UI layout or media handling',
        ],
      },
    ],
  },
  {
    slug: 'monitoring-agent-activity',
    title: 'Monitoring agent activity',
    categoryId: 'using-agentic',
    categoryTitle: 'Using Agentic',
    summary:
      'Observe task status, tool invocations, execution logs, and progress across active agents.',
    sections: [
      {
        heading: 'Real-time execution visibility',
        paragraphs: [
          'As agents plan and execute work, Agentic records each step in the activity stream: which agent picked up a task, which files were inspected or updated, which commands were executed, and whether checks passed or failed.',
        ],
      },
      {
        heading: 'Handling blocked or failed tasks',
        paragraphs: [
          'If a command returns a non-zero exit code or a task encounters a missing dependency, the dashboard highlights the failure in the Failed tasks counter and logs so you can review the error or let a debugging agent investigate.',
        ],
      },
    ],
  },
  {
    slug: 'managing-projects',
    title: 'Managing projects',
    categoryId: 'using-agentic',
    categoryTitle: 'Using Agentic',
    summary:
      'Switch between workspaces, pause active agents, and review completed work.',
    sections: [
      {
        heading: 'Switching and archiving',
        paragraphs: [
          'Keep multiple software projects organized without mixing task histories or file contexts. Before closing or switching projects, ensure running tasks have finished or been paused cleanly so file changes remain consistent.',
        ],
      },
    ],
  },

  // 3. Agents
  {
    slug: 'agent-roles',
    title: 'Agent roles',
    categoryId: 'agents',
    categoryTitle: 'Agents',
    summary:
      'How Agentic separates responsibilities across planning, implementation, testing, debugging, and review.',
    sections: [
      {
        heading: 'Specialized responsibilities',
        paragraphs: [
          'Instead of relying on a single generalist prompt for every action, Agentic Systems supports specialized roles within a shared workspace. Each role focuses on a well-defined stage of software engineering.',
        ],
        bullets: [
          'Planning and coordination: Breaks an objective into ordered tasks and tracks dependencies.',
          'Development: Creates files, modifies source code, and wires project components.',
          'Testing and verification: Runs test suites, build checks, and validation commands.',
          'Debugging and review: Diagnoses test failures, inspects diffs, and checks requirements.',
        ],
      },
    ],
  },
  {
    slug: 'multi-agent-collaboration',
    title: 'Multi-agent collaboration',
    categoryId: 'agents',
    categoryTitle: 'Agents',
    summary:
      'How multiple agents share workspace context, hand off subtasks, and avoid conflicting edits.',
    sections: [
      {
        heading: 'Shared execution environment',
        paragraphs: [
          'Agents collaborate inside the same project workspace. When a coordinating agent decomposes a larger objective, implementation, testing, and review tasks can be delegated across agents while sharing visibility into the repository state.',
        ],
      },
    ],
  },
  {
    slug: 'agent-lifecycle',
    title: 'Agent lifecycle',
    categoryId: 'agents',
    categoryTitle: 'Agents',
    summary:
      'Understand agent states from spawning and active work through idle, blocked, or completion.',
    sections: [
      {
        heading: 'State transitions',
        paragraphs: [
          'An agent begins when spawned for a workspace or task. During its lifecycle, it transitions between idle, active execution, waiting for tool or user approval, blocked on a dependency, and completed.',
        ],
      },
    ],
  },
  {
    slug: 'task-execution',
    title: 'Task execution',
    categoryId: 'agents',
    categoryTitle: 'Agents',
    summary:
      'Follow the step-by-step execution loop from task assignment to verified completion.',
    sections: [
      {
        heading: 'Iterative verification loop',
        paragraphs: [
          'For each task, an agent reads relevant project files, plans the modification, applies edits using file tools, runs build or test commands, inspects the output, and repeats until verification passes or an issue requires human attention.',
        ],
      },
    ],
  },

  // 4. Tools and Permissions
  {
    slug: 'file-operations',
    title: 'File operations',
    categoryId: 'tools-permissions',
    categoryTitle: 'Tools and Permissions',
    summary:
      'How agents read, create, edit, and search files within the active project directory.',
    sections: [
      {
        heading: 'Workspace-scoped file access',
        paragraphs: [
          'Agents inspect existing source files before editing so changes match your codebase structure. Supported file operations include reading file contents, listing directories, creating new modules, and applying targeted edits.',
        ],
      },
    ],
  },
  {
    slug: 'command-execution',
    title: 'Command execution',
    categoryId: 'tools-permissions',
    categoryTitle: 'Tools and Permissions',
    summary:
      'Run approved build, lint, test, and runtime commands inside the project environment.',
    sections: [
      {
        heading: 'Terminal tool execution',
        paragraphs: [
          'Software projects require real compiler, linter, and test-runner feedback. Agentic executes approved terminal commands in the project root and streams stdout/stderr back to the agent and execution log.',
        ],
      },
    ],
  },
  {
    slug: 'dependency-installation',
    title: 'Dependency installation',
    categoryId: 'tools-permissions',
    categoryTitle: 'Tools and Permissions',
    summary:
      'Manage project packages safely when an objective requires new libraries or tools.',
    sections: [
      {
        heading: 'Controlled package changes',
        paragraphs: [
          'When a task requires installing packages, agents inspect existing manifest files first and run package-manager commands according to your workspace permission policy.',
        ],
      },
    ],
  },
  {
    slug: 'git-operations',
    title: 'Git operations',
    categoryId: 'tools-permissions',
    categoryTitle: 'Tools and Permissions',
    summary:
      'Inspect repository status, review diffs, and track changes made during autonomous tasks.',
    sections: [
      {
        heading: 'Change inspection',
        paragraphs: [
          'Working inside a Git-initialized project makes every agent edit auditable. Agents can check repository status and diffs, and you can review every modified line before committing changes.',
        ],
      },
    ],
  },
  {
    slug: 'security-and-permissions',
    title: 'Security and permissions',
    categoryId: 'tools-permissions',
    categoryTitle: 'Tools and Permissions',
    summary:
      'How approval boundaries, directory scoping, and permission policies protect your system.',
    sections: [
      {
        heading: 'Explicit boundaries',
        paragraphs: [
          'Agentic separates read-only inspection from file modifications and shell commands. You can require confirmation before agents execute commands or modify sensitive files, keeping full control over your Windows environment.',
        ],
      },
    ],
  },

  // 5. Multimodal Capabilities
  {
    slug: 'image-inspection',
    title: 'Image inspection',
    categoryId: 'multimodal',
    categoryTitle: 'Multimodal Capabilities',
    summary:
      'Provide UI mockups, error screenshots, or diagrams for agents to inspect visually.',
    sections: [
      {
        heading: 'Visual context for development',
        paragraphs: [
          'Attach screenshots, interface mockups, or architecture diagrams directly to a development task. Agents can inspect layout proportions, text details, and visual regressions to implement or debug UI work accurately.',
        ],
      },
    ],
  },
  {
    slug: 'video-understanding',
    title: 'Video understanding',
    categoryId: 'multimodal',
    categoryTitle: 'Multimodal Capabilities',
    summary:
      'Analyze screen recordings and video inputs using ordered frame sequences and timestamps.',
    sections: [
      {
        heading: 'Frame sequences and timestamps',
        paragraphs: [
          'When you supply a screen recording of a bug, animation, or interactive user flow, Agentic processes the video as frame sequences paired with timestamps. This allows agents to pinpoint the exact moment a state transition or visual defect occurs.',
        ],
        bullets: [
          'Pinpoint timing-sensitive UI bugs across interaction sequences',
          'Reference specific timestamps when explaining observed behaviour',
          'Verify animations and multi-step flows captured in recordings',
        ],
      },
    ],
  },
  {
    slug: 'audio-processing',
    title: 'Audio processing',
    categoryId: 'multimodal',
    categoryTitle: 'Multimodal Capabilities',
    summary:
      'Supply spoken requirements, voice notes, or audio assets as task context.',
    sections: [
      {
        heading: 'Audio inputs in workflows',
        paragraphs: [
          'Audio inputs allow you to attach spoken descriptions or audio files relevant to your project so agents can transcribe requirements or inspect project audio assets alongside code.',
        ],
      },
    ],
  },
  {
    slug: 'supported-media-formats',
    title: 'Supported media formats',
    categoryId: 'multimodal',
    categoryTitle: 'Multimodal Capabilities',
    summary:
      'Common image, video, and audio file formats accepted by multimodal inspection.',
    sections: [
      {
        heading: 'Accepted file formats',
        paragraphs: [
          'Support depends on the active AI provider and local media handling, covering standard web and desktop media containers.',
        ],
        bullets: [
          'Images: PNG, JPEG, WebP, GIF',
          'Video: MP4, WebM, MOV (analyzed via frame sequences and timestamps)',
          'Audio: MP3, WAV, M4A, OGG',
        ],
      },
    ],
  },

  // 6. Skills
  {
    slug: 'understanding-skills',
    title: 'Understanding skills',
    categoryId: 'skills',
    categoryTitle: 'Skills',
    summary:
      'What reusable agent skills are and how they package instructions, references, and helper scripts.',
    sections: [
      {
        heading: 'Modular capabilities',
        paragraphs: [
          'Skills extend what agents know how to do reliably. A skill bundles structured instructions, domain guidelines, reference materials, and optional scripts so agents follow repeatable procedures across different projects.',
        ],
      },
    ],
  },
  {
    slug: 'installing-skills',
    title: 'Installing skills',
    categoryId: 'skills',
    categoryTitle: 'Skills',
    summary:
      'Add verified skills to your workspace or user library so agents can load them on demand.',
    sections: [
      {
        heading: 'Adding skill packages',
        paragraphs: [
          'Place or register a skill folder containing its instruction manifest and supporting resources. Once registered, agents discover when a skill matches the active task and load its instructions before acting.',
        ],
      },
    ],
  },
  {
    slug: 'managing-skill-dependencies',
    title: 'Managing skill dependencies',
    categoryId: 'skills',
    categoryTitle: 'Skills',
    summary:
      'Inspect tool or runtime prerequisites declared by a skill before enabling it.',
    sections: [
      {
        heading: 'Prerequisite checks',
        paragraphs: [
          'Some skills rely on specific CLI utilities, libraries, or environment variables. Review a skill’s documented requirements before running tasks that depend on it to avoid mid-task interruptions.',
        ],
      },
    ],
  },
  {
    slug: 'running-skill-scripts',
    title: 'Running skill scripts',
    categoryId: 'skills',
    categoryTitle: 'Skills',
    summary:
      'Understand how agents invoke helper scripts bundled inside a skill under your permission settings.',
    sections: [
      {
        heading: 'Auditable script execution',
        paragraphs: [
          'Helper scripts bundled with a skill execute through the same command-execution tool used for project commands, meaning they remain visible in execution logs and subject to your approval rules.',
        ],
      },
    ],
  },

  // 7. Troubleshooting
  {
    slug: 'installation-problems',
    title: 'Installation problems',
    categoryId: 'troubleshooting',
    categoryTitle: 'Troubleshooting',
    summary:
      'Resolve Windows SmartScreen prompts, incomplete downloads, or portable archive extraction issues.',
    sections: [
      {
        heading: 'Common installation checks',
        paragraphs: [
          'If an installer fails to launch or extract, first verify the downloaded file size and SHA-256 checksum against the official GitHub Release entry. For Portable builds, extract the entire archive to a writable user folder before running the executable.',
        ],
      },
    ],
  },
  {
    slug: 'provider-configuration',
    title: 'Provider configuration',
    categoryId: 'troubleshooting',
    categoryTitle: 'Troubleshooting',
    summary:
      'Diagnose authentication errors, invalid API keys, or model connection timeouts.',
    sections: [
      {
        heading: 'Verifying credentials and network access',
        paragraphs: [
          'If tasks fail immediately with authentication or connection messages, confirm your AI provider credentials are active, verify model name selection, and ensure outbound HTTPS requests are allowed by your firewall or proxy.',
        ],
      },
    ],
  },
  {
    slug: 'runtime-problems',
    title: 'Runtime problems',
    categoryId: 'troubleshooting',
    categoryTitle: 'Troubleshooting',
    summary:
      'Troubleshoot stalled tasks, failed build commands, or unexpected agent outputs.',
    sections: [
      {
        heading: 'Inspecting execution logs',
        paragraphs: [
          'Open the task activity log to see the exact command or file edit that failed. Most runtime errors trace back to missing project dependencies, locked files on Windows, or conflicting background processes.',
        ],
      },
    ],
  },
  {
    slug: 'permission-errors',
    title: 'Permission errors',
    categoryId: 'troubleshooting',
    categoryTitle: 'Troubleshooting',
    summary:
      'Fix file access denials or blocked command approvals in Windows workspaces.',
    sections: [
      {
        heading: 'Workspace path and Windows permissions',
        paragraphs: [
          'Avoid placing projects inside protected system directories such as Program Files. Use a standard user directory where both your Windows account and project build tools have read and write access.',
        ],
      },
    ],
  },
  {
    slug: 'common-questions',
    title: 'Common questions',
    categoryId: 'troubleshooting',
    categoryTitle: 'Troubleshooting',
    summary:
      'Quick answers to frequent operational questions while using Agentic Systems.',
    sections: [
      {
        heading: 'Where to find answers',
        paragraphs: [
          'For licensing, supported operating systems, local execution, and update guidance, visit the dedicated FAQ page or check open discussions in the official community hub.',
        ],
      },
    ],
  },
];
