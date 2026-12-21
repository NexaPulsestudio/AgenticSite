export interface CapabilityItem {
  title: string;
  summary: string;
}

export const HOMEPAGE_CAPABILITIES: CapabilityItem[] = [
  {
    title: 'Autonomous software development',
    summary:
      'Translate plain-language development objectives into structured engineering tasks carried through from planning to verification.',
  },
  {
    title: 'Multi-agent collaboration',
    summary:
      'Coordinate specialized agents across implementation, testing, debugging, and code review inside one shared workspace.',
  },
  {
    title: 'Project planning and execution',
    summary:
      'Break complex changes into ordered work items, track dependencies, and surface blocked or failed tasks clearly.',
  },
  {
    title: 'File creation and modification',
    summary:
      'Inspect existing project structures, create new modules, and apply targeted edits scoped to the open workspace.',
  },
  {
    title: 'Terminal and development tools',
    summary:
      'Run approved compilers, package managers, linters, and Git commands with live output captured for review.',
  },
  {
    title: 'Automated testing and debugging',
    summary:
      'Execute test suites after edits, inspect failure logs, and iterate until verification checks pass cleanly.',
  },
  {
    title: 'Multimodal perception',
    summary:
      'Inspect images, understand video through frame sequences and timestamps, and process audio context alongside code.',
  },
  {
    title: 'Reusable agent skills',
    summary:
      'Equip agents with modular skill packages containing domain instructions, reference files, and supporting scripts.',
  },
];

export interface WorkflowStage {
  title: string;
  description: string;
}

export const HOMEPAGE_WORKFLOW: WorkflowStage[] = [
  {
    title: 'User gives a development objective',
    description: 'State the goal, constraints, and optional visual or media context.',
  },
  {
    title: 'Agentic analyses the task',
    description: 'Inspects workspace files, dependencies, and project configuration.',
  },
  {
    title: 'Agents coordinate',
    description: 'Assigns planning, coding, testing, and review responsibilities.',
  },
  {
    title: 'Tools execute the work',
    description: 'Creates or edits files and runs approved development commands.',
  },
  {
    title: 'Results are tested and reviewed',
    description: 'Verifies builds and test suites before presenting changes.',
  },
];

export interface LifecycleStage {
  title: string;
  summary: string;
  whatHappens: string[];
  userControl: string;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    title: 'Create or open a project',
    summary:
      'Start with a clean folder or select an existing codebase on your Windows machine.',
    whatHappens: [
      'Agentic binds file and command tools to your chosen workspace root.',
      'Your project workspace stays on your local disk; context included in model requests is sent to the AI provider you configure.',
    ],
    userControl: 'You choose the exact directory agents are allowed to inspect.',
  },
  {
    title: 'Give Agentic a development objective',
    summary:
      'Describe what you want built, changed, or repaired in clear, everyday language.',
    whatHappens: [
      'Your objective becomes the governing specification for the session.',
      'Optional screenshots, videos, or audio files can be attached as context.',
    ],
    userControl: 'You define scope, constraints, and acceptance expectations.',
  },
  {
    title: 'Agentic analyses the request',
    summary:
      'Before writing code, Agentic inspects the workspace to understand existing files and tooling.',
    whatHappens: [
      'Reads project structure, dependency manifests, and configuration files.',
      'Identifies relevant modules, skills, and verification commands.',
    ],
    userControl: 'Agents inspect relevant project context before editing; you can review file changes and execution activity.',
  },
  {
    title: 'Agents plan and coordinate the work',
    summary:
      'Tasks are organized across specialized roles so work progresses systematically.',
    whatHappens: [
      'Implementation, testing, debugging, and review tasks are sequenced.',
      'Active agents and open task counts update in the Workforce overview.',
    ],
    userControl: 'Monitor agent states or pause execution at any point.',
  },
  {
    title: 'Agents use available development tools',
    summary:
      'Agents create files, edit code, and run approved commands in the shared environment.',
    whatHappens: [
      'Targeted file changes are written directly to the project workspace.',
      'Approved terminal commands run with output streamed to execution logs.',
    ],
    userControl: 'Permission rules govern command execution and tool boundaries.',
  },
  {
    title: 'The project is tested and reviewed',
    summary:
      'Changes are checked against compilers, test suites, and code review criteria.',
    whatHappens: [
      'Failures trigger diagnostic inspection and targeted debugging cycles.',
      'Review passes check that edits align with the original objective.',
    ],
    userControl: 'Failed or blocked tasks surface explicitly rather than hiding errors.',
  },
  {
    title: 'The user inspects the resulting work',
    summary:
      'Review modified files, execution logs, and verification results before accepting.',
    whatHappens: [
      'Inspect changed files, diffs, and test summaries inside your workspace.',
      'Follow up with refinements or commit changes using standard Git workflows.',
    ],
    userControl: 'You control configured permissions and can review changes; automatic execution depends on your settings.',
  },
];

export interface FeatureDetail {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
  boundaryNote: string;
}

export const FEATURE_DETAILS: FeatureDetail[] = [
  {
    id: 'autonomous-development',
    title: 'Autonomous development',
    description:
      'Agents interpret development objectives, break work into concrete tasks, and execute implementation steps through supported workspace tools rather than stopping at isolated code suggestions.',
    capabilities: [
      'Translates high-level objectives into actionable engineering tasks',
      'Reads existing codebases to match project conventions and structure',
      'Iterates when checks fail instead of abandoning incomplete work',
    ],
    boundaryNote:
      'Execution relies on the AI model provider configured by the user.',
  },
  {
    id: 'multi-agent-collaboration',
    title: 'Multi-agent collaboration',
    description:
      'Different agents can collaborate across development, testing, debugging, and code review while operating against the same project state.',
    capabilities: [
      'Separates planning, implementation, verification, and review responsibilities',
      'Tracks active, idle, completed, and blocked task states in Workforce views',
      'Coordinates handoffs between code authoring and diagnostic debugging',
    ],
    boundaryNote:
      'Agent count and token usage are surfaced transparently in the dashboard.',
  },
  {
    id: 'project-execution',
    title: 'Project execution',
    description:
      'Agents inspect project directories, create new files, modify existing source code, and execute approved terminal commands inside the active workspace.',
    capabilities: [
      'Directory listing, file search, file creation, and targeted code edits',
      'Approved command execution for builds, tests, linters, and package installs',
      'Git status and diff inspection for auditable repository changes',
    ],
    boundaryNote:
      'Tool access is governed by workspace scoping and user permission settings.',
  },
  {
    id: 'multimodal-perception',
    title: 'Multimodal perception',
    description:
      'Software projects involve visual interfaces, motion defects, and spoken context. Agentic supports multimodal inputs so agents can inspect non-text artifacts directly.',
    capabilities: [
      'Image inspection for UI mockups, screenshots, and error captures',
      'Video understanding using ordered frame sequences paired with timestamps',
      'Audio processing for spoken requirements and project media assets',
    ],
    boundaryNote:
      'Video analysis inspects frame sequences and timestamps to locate exact moments.',
  },
  {
    id: 'skills-and-reusable-capabilities',
    title: 'Skills and reusable capabilities',
    description:
      'Reusable skills extend what agents know how to accomplish. Each skill packages structured instructions, reference documentation, dependencies, and optional helper scripts.',
    capabilities: [
      'Load domain-specific guidance automatically when a task matches a skill',
      'Share repeatable engineering checklists and conventions across projects',
      'Invoke skill-bundled scripts through auditable command execution',
    ],
    boundaryNote:
      'Skills operate within the same permission model as standard workspace tools.',
  },
  {
    id: 'execution-monitoring',
    title: 'Execution monitoring',
    description:
      'Users can observe active agents, open and failed task counts, token requests, activity timelines, and command output logs throughout every run.',
    capabilities: [
      'Overview counters for active agents, open tasks, tokens, and failed tasks',
      'Workforce view showing running agent status and assignments',
      'Detailed execution logs recording file operations and command results',
    ],
    boundaryNote:
      'Zero hidden background changes—every tool invocation is logged for inspection.',
  },
];
