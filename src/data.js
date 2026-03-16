// ===== TOOLS (Detailed) =====
export const tools = [
  {
    icon: '📖',
    name: 'Read',
    description: 'Read files from your filesystem with full content display.',
    details: [
      'Reads up to 2000 lines by default',
      'Supports code files, images (PNG, JPG), PDFs, and Jupyter notebooks (.ipynb)',
      'Use offset and limit params for large files',
      'For PDFs over 10 pages, must specify page range (e.g., pages: "1-5")',
      'Returns content with line numbers (cat -n format)',
      'Can read multiple files in parallel for speed',
    ],
    example: 'Read file_path="/src/App.jsx"',
  },
  {
    icon: '✏️',
    name: 'Edit',
    description: 'Make precise string replacements in existing files.',
    details: [
      'Performs exact string match and replace (old_string → new_string)',
      'Must Read the file first before editing',
      'old_string must be unique in the file, or use replace_all: true',
      'Preserves exact indentation — match whitespace precisely',
      'Use replace_all for renaming variables across a file',
      'Preferred over Write for modifying existing files (sends only the diff)',
    ],
    example: 'Edit file_path="/src/App.jsx" old_string="Hello" new_string="Hi"',
  },
  {
    icon: '📝',
    name: 'Write',
    description: 'Create new files or completely overwrite existing files.',
    details: [
      'Overwrites the entire file content',
      'Must Read the file first if it already exists',
      'Use for creating new files or complete rewrites',
      'Prefer Edit tool for partial modifications',
      'Never creates documentation files unless explicitly asked',
    ],
    example: 'Write file_path="/src/utils.js" content="export const add = (a, b) => a + b"',
  },
  {
    icon: '🔍',
    name: 'Glob',
    description: 'Fast file pattern matching across your entire codebase.',
    details: [
      'Supports glob patterns like "**/*.js" or "src/**/*.tsx"',
      'Returns matching file paths sorted by modification time',
      'Works with any codebase size',
      'Much faster than using find or ls commands',
      'Use instead of Bash find commands',
      'Can run multiple glob searches in parallel',
    ],
    example: 'Glob pattern="src/**/*.jsx"',
  },
  {
    icon: '🔎',
    name: 'Grep',
    description: 'Search file contents using regex patterns. Built on ripgrep.',
    details: [
      'Full regex syntax support (e.g., "log.*Error", "function\\s+\\w+")',
      'Output modes: content (matching lines), files_with_matches (paths only), count',
      'Filter by glob pattern or file type (js, py, rust, go, etc.)',
      'Context lines with -A (after), -B (before), -C (both) params',
      'Case insensitive search with -i flag',
      'Multiline matching with multiline: true',
      'Use head_limit to cap results',
    ],
    example: 'Grep pattern="useState" type="jsx" output_mode="content"',
  },
  {
    icon: '💻',
    name: 'Bash',
    description: 'Execute shell commands in your terminal environment.',
    details: [
      'Working directory persists between commands',
      'Default timeout: 2 minutes (max 10 minutes)',
      'Can run commands in background with run_in_background: true',
      'Use && to chain dependent commands',
      'Use parallel tool calls for independent commands',
      'Should NOT be used when a dedicated tool exists (use Read instead of cat, etc.)',
      'Supports Unix shell syntax even on Windows',
    ],
    example: 'Bash command="npm run build" timeout=60000',
  },
  {
    icon: '🤖',
    name: 'Agent',
    description: 'Launch specialized sub-agents for complex multi-step tasks.',
    details: [
      'Multiple agent types: general-purpose, Explore, Plan',
      'Agents work autonomously with their own context',
      'Can run in background for parallel work',
      'Agents can be resumed with their ID for follow-up work',
      'Isolation mode: "worktree" for git-isolated work',
      'Launch multiple agents concurrently for maximum speed',
      'Results returned as a single message when done',
    ],
    example: 'Agent subagent_type="Explore" prompt="Find all API endpoints"',
  },
  {
    icon: '🌐',
    name: 'WebFetch',
    description: 'Fetch content from URLs — documentation, APIs, web pages.',
    details: [
      'Retrieves full page content from any URL',
      'Great for reading documentation and API references',
      'Can fetch JSON from REST APIs',
      'Use for checking external resources referenced in code',
    ],
    example: 'WebFetch url="https://docs.example.com/api"',
  },
  {
    icon: '🔗',
    name: 'WebSearch',
    description: 'Search the web for information, docs, and solutions.',
    details: [
      'Find documentation, tutorials, and Stack Overflow answers',
      'Search for error messages and solutions',
      'Discover library APIs and usage examples',
      'Research best practices and design patterns',
    ],
    example: 'WebSearch query="react useEffect cleanup pattern"',
  },
  {
    icon: '📓',
    name: 'NotebookEdit',
    description: 'Edit Jupyter notebook cells — add, modify, or remove cells.',
    details: [
      'Edit specific cells in .ipynb files',
      'Add new code or markdown cells',
      'Modify existing cell content',
      'Remove cells from notebooks',
      'Works with the Read tool to first view notebook contents',
    ],
    example: 'NotebookEdit notebook_path="analysis.ipynb" cell_index=0 new_source="import pandas as pd"',
  },
  {
    icon: '⚡',
    name: 'Skill',
    description: 'Execute registered skills (slash commands with special abilities).',
    details: [
      'Invokes skills listed in system reminders',
      'Skills provide specialized domain knowledge',
      'Can pass arguments to skills',
      'Must only use for listed user-invocable skills',
      'Triggered by /command syntax from users',
    ],
    example: 'Skill skill="commit" args="-m Fix login bug"',
  },
]

// ===== SLASH COMMANDS (Detailed) =====
export const slashCommands = [
  { command: '/help', description: 'Get help with using Claude Code features and capabilities', category: 'Info' },
  { command: '/clear', description: 'Clear the entire conversation history and start a fresh session', category: 'Session' },
  { command: '/compact', description: 'Compress conversation to save context window space. Optionally provide custom instructions for the summary', category: 'Session' },
  { command: '/config', description: 'Open and modify Claude Code configuration settings', category: 'Settings' },
  { command: '/cost', description: 'Display detailed token usage and estimated cost for the current session', category: 'Info' },
  { command: '/doctor', description: 'Run diagnostics to check your Claude Code installation health', category: 'Info' },
  { command: '/init', description: 'Create a new CLAUDE.md file in your project root with starter conventions', category: 'Project' },
  { command: '/login', description: 'Switch between Anthropic accounts or re-authenticate', category: 'Auth' },
  { command: '/logout', description: 'Sign out from your current Anthropic account', category: 'Auth' },
  { command: '/memory', description: 'Open and edit your Claude Code persistent memory files', category: 'Memory' },
  { command: '/model', description: 'Switch between Claude models — Opus (most capable), Sonnet (balanced), Haiku (fastest)', category: 'Settings' },
  { command: '/permissions', description: 'View and manage which tools are allowed or blocked', category: 'Settings' },
  { command: '/review', description: 'Review all code changes in the current project (like a code review)', category: 'Project' },
  { command: '/status', description: 'Show current session info — model, tokens used, project context', category: 'Info' },
  { command: '/terminal-setup', description: 'Install shell integration for enhanced terminal features (Shift+Enter support)', category: 'Settings' },
  { command: '/vim', description: 'Toggle vim-style keybindings for the input editor', category: 'Settings' },
  { command: '/fast', description: 'Toggle fast mode — same model with faster output speed', category: 'Settings' },
]

// ===== SKILLS (Detailed) =====
export const skills = [
  {
    name: '/commit',
    description: 'Create a well-formatted git commit',
    details: 'Analyzes staged and unstaged changes, drafts a descriptive commit message following the repo\'s style, stages relevant files, and creates the commit. Includes Co-Authored-By tag. Never amends existing commits unless asked.',
  },
  {
    name: '/review-pr',
    description: 'Review a pull request',
    details: 'Fetches PR details using GitHub CLI (gh), analyzes all changes across commits, checks for bugs, style issues, and improvements. Provides structured feedback with code suggestions.',
  },
  {
    name: '/claude-api',
    description: 'Build apps with the Claude API or Anthropic SDK',
    details: 'Triggers when code imports anthropic or @anthropic-ai/sdk. Helps with Claude API usage, tool use, Anthropic SDK patterns, and Agent SDK development. Does NOT trigger for other AI SDKs.',
  },
  {
    name: '/simplify',
    description: 'Review changed code for quality and efficiency',
    details: 'Examines recently changed code for reuse opportunities, code quality issues, and efficiency improvements. Automatically fixes any problems found.',
  },
  {
    name: '/loop',
    description: 'Run a command on a recurring interval',
    details: 'Sets up a recurring task — e.g., "/loop 5m /commit" runs /commit every 5 minutes. Defaults to 10-minute intervals. Great for polling deploy status or running periodic checks.',
  },
  {
    name: '/keybindings-help',
    description: 'Customize keyboard shortcuts',
    details: 'Helps configure ~/.claude/keybindings.json — rebind keys, add chord bindings, change the submit key, and customize all keyboard shortcuts in Claude Code.',
  },
]

// ===== AGENT TYPES (Detailed) =====
export const agentTypes = [
  {
    name: 'General Purpose',
    description: 'The default agent for complex, multi-step tasks.',
    details: [
      'Has access to ALL tools (Read, Edit, Write, Bash, Grep, Glob, WebFetch, WebSearch, etc.)',
      'Best for: researching complex questions, multi-file code changes, executing multi-step tasks',
      'Use when search may require multiple rounds of exploration',
      'Can be run in background for parallel work',
      'Supports resuming with agent ID for follow-up',
    ],
  },
  {
    name: 'Explore',
    description: 'Fast agent specialized for codebase exploration.',
    details: [
      'Tools: All tools EXCEPT Agent, Edit, Write, NotebookEdit',
      'Read-only — cannot modify files',
      'Specify thoroughness: "quick", "medium", or "very thorough"',
      'Best for: finding files by patterns, searching code for keywords, understanding codebase structure',
      'Faster than general-purpose for exploration tasks',
    ],
  },
  {
    name: 'Plan',
    description: 'Software architect agent for designing implementation plans.',
    details: [
      'Tools: All tools EXCEPT Agent, Edit, Write, NotebookEdit',
      'Read-only — designs plans without implementing',
      'Returns step-by-step implementation plans',
      'Identifies critical files and architectural trade-offs',
      'Best for: planning complex features before coding',
    ],
  },
  {
    name: 'claude-code-guide',
    description: 'Expert on Claude Code, Agent SDK, and Claude API.',
    details: [
      'Tools: Glob, Grep, Read, WebFetch, WebSearch',
      'Answers questions about Claude Code features, hooks, slash commands, MCP servers, settings',
      'Helps with Claude Agent SDK for building custom agents',
      'Assists with Claude API usage, tool use, and Anthropic SDK',
      'Can be resumed if already running',
    ],
  },
  {
    name: 'statusline-setup',
    description: 'Configure the Claude Code status line setting.',
    details: [
      'Tools: Read, Edit',
      'Specialized for status line configuration',
      'Modifies settings files for status display customization',
    ],
  },
]

// ===== MEMORY SYSTEM =====
export const memoryTypes = [
  {
    name: 'User',
    description: 'Information about you — role, goals, preferences, knowledge level.',
    example: 'User is a data scientist focused on observability/logging.',
    when: 'When Claude learns details about your role, preferences, or expertise.',
  },
  {
    name: 'Feedback',
    description: 'Corrections and guidance you give Claude. Prevents repeating mistakes.',
    example: 'Don\'t mock the database in tests — use real DB for integration tests.',
    when: 'When you correct Claude\'s approach in a way applicable to future work.',
  },
  {
    name: 'Project',
    description: 'Ongoing work context — goals, deadlines, initiatives, decisions.',
    example: 'Merge freeze begins March 5 for mobile release. Flag non-critical PRs.',
    when: 'When you share project context not derivable from code or git history.',
  },
  {
    name: 'Reference',
    description: 'Pointers to external resources — where to find information.',
    example: 'Pipeline bugs tracked in Linear project "INGEST".',
    when: 'When you mention external tools, dashboards, or documentation locations.',
  },
]

export const memoryDetails = [
  'Memories persist across conversations in ~/.claude/projects/<project>/memory/',
  'MEMORY.md is the index file — lists all memory files with brief descriptions',
  'Each memory is a separate .md file with frontmatter (name, description, type)',
  'Claude auto-saves memories when it learns relevant information',
  'Use /memory command to manually view and edit memories',
  'Ask Claude to "remember" something to save it immediately',
  'Ask Claude to "forget" something to remove the relevant memory',
  'Memories are NOT for: code patterns (read code instead), git history (use git log), or temp task details',
]

// ===== CLAUDE.md =====
export const claudeMdDetails = {
  description: 'CLAUDE.md is a special file Claude reads automatically when starting a conversation in your project. Think of it as your project\'s instruction manual for Claude.',
  locations: [
    { path: '~/.claude/CLAUDE.md', scope: 'Global — applies to all projects' },
    { path: 'project-root/CLAUDE.md', scope: 'Project — applies to this repo' },
    { path: 'project-root/.claude/CLAUDE.md', scope: 'Project (hidden) — same as above but hidden' },
    { path: 'any-subdirectory/CLAUDE.md', scope: 'Directory — applies when working in that directory' },
  ],
  whatToInclude: [
    'Coding style and conventions (tabs vs spaces, naming conventions, etc.)',
    'Build and test commands (how to run, build, lint, deploy)',
    'Architecture overview (folder structure, key patterns)',
    'Common workflows and procedures',
    'Things to avoid or watch out for',
    'Project-specific terminology',
    'Preferred libraries and tools',
  ],
  example: `# CLAUDE.md

## Build & Test
- Run tests: \`npm test\`
- Run single test: \`npm test -- --grep "test name"\`
- Build: \`npm run build\`
- Lint: \`npm run lint\`

## Code Style
- Use TypeScript for all new files
- Prefer functional components with hooks
- Use named exports, not default exports
- Error messages should be user-friendly

## Architecture
- /src/components — React components
- /src/hooks — Custom React hooks
- /src/api — API client functions
- /src/utils — Shared utilities`,
}

// ===== MCP SERVERS =====
export const mcpServers = [
  {
    name: 'Slack Integration',
    description: 'Read channels, send messages, search conversations, create/update canvases.',
    tools: ['slack_send_message', 'slack_read_channel', 'slack_search_users', 'slack_search_channels', 'slack_create_canvas'],
  },
  {
    name: 'Atlassian (Jira + Confluence)',
    description: 'Manage Jira issues, Confluence pages, search across Atlassian products.',
    tools: ['createJiraIssue', 'editJiraIssue', 'searchJiraIssuesUsingJql', 'createConfluencePage', 'getConfluencePage'],
  },
  {
    name: 'IDE Integration',
    description: 'Execute code in your IDE, get diagnostics and error information.',
    tools: ['executeCode', 'getDiagnostics'],
  },
  {
    name: 'Custom MCP Servers',
    description: 'You can add your own MCP servers for databases, APIs, internal tools, and more. Configure in .claude/settings.json.',
    tools: ['Any custom tools you define'],
  },
]

export const mcpDescription = 'Model Context Protocol (MCP) allows Claude Code to connect to external services. MCP servers expose tools that Claude can call, extending its capabilities beyond the built-in tools.'

// ===== HOOKS =====
export const hooksInfo = {
  description: 'Hooks are shell commands that execute automatically in response to Claude Code events. They run as part of your workflow and their output is treated as user feedback.',
  types: [
    {
      name: 'user-prompt-submit-hook',
      description: 'Runs when you submit a prompt. Can validate or transform your input before Claude processes it.',
    },
    {
      name: 'Tool-specific hooks',
      description: 'Run before or after specific tool calls (e.g., before a file write, after a bash command). Can block or modify tool behavior.',
    },
  ],
  useCases: [
    'Auto-format code after every file write',
    'Run linting after edits',
    'Validate commits before they\'re created',
    'Log all tool usage for audit',
    'Block certain operations in specific directories',
    'Auto-run tests after code changes',
  ],
  configLocation: 'Configure hooks in your Claude Code settings file (~/.claude/settings.json or project .claude/settings.json)',
}

// ===== CLI FLAGS =====
export const cliFlags = [
  { flag: 'claude', description: 'Launch Claude Code in interactive mode', category: 'Basic' },
  { flag: 'claude "your task"', description: 'Start with an initial prompt/task', category: 'Basic' },
  { flag: 'claude -p "prompt"', description: 'Non-interactive / print mode — runs once and exits. Great for scripts and CI/CD', category: 'Basic' },
  { flag: '--model <model>', description: 'Choose model: claude-opus-4-6, claude-sonnet-4-6, claude-haiku-4-5-20251001', category: 'Model' },
  { flag: '--allowedTools <tools>', description: 'Pre-approve specific tools to skip permission prompts', category: 'Permissions' },
  { flag: '--resume', description: 'Resume the most recent conversation', category: 'Session' },
  { flag: '--resume <session-id>', description: 'Resume a specific conversation by ID', category: 'Session' },
  { flag: '--continue', description: 'Continue the most recent conversation (alias for --resume)', category: 'Session' },
  { flag: '--output-format json', description: 'Output in JSON format (useful with -p for scripting)', category: 'Output' },
  { flag: '--verbose', description: 'Show detailed output including tool calls', category: 'Output' },
  { flag: '--max-turns <n>', description: 'Limit the number of agentic turns in -p mode', category: 'Limits' },
  { flag: '--system-prompt <text>', description: 'Add a custom system prompt (only works with -p)', category: 'Advanced' },
  { flag: '--permission-mode', description: 'Set permission mode for the session', category: 'Permissions' },
]

// ===== IDE INTEGRATION =====
export const ideIntegration = {
  description: 'Claude Code integrates with popular IDEs for a seamless coding experience.',
  ides: [
    {
      name: 'VS Code',
      features: [
        'Claude Code extension available in VS Code marketplace',
        'Inline chat within your editor',
        'See file changes in real-time as Claude edits',
        'Terminal panel integration',
        'Diagnostics and error reporting via MCP',
        'Code execution support',
      ],
    },
    {
      name: 'JetBrains IDEs',
      features: [
        'Plugin available for IntelliJ, WebStorm, PyCharm, etc.',
        'Terminal integration within the IDE',
        'File sync — see changes as Claude makes them',
        'Works with the IDE\'s built-in terminal',
      ],
    },
    {
      name: 'Terminal',
      features: [
        'Works in any terminal emulator',
        'Shell integration via /terminal-setup for enhanced features',
        'Shift+Enter support for multiline input',
        'Works over SSH for remote development',
      ],
    },
  ],
}

// ===== CONFIGURATION =====
export const configDetails = {
  description: 'Claude Code stores its configuration in the ~/.claude/ directory.',
  structure: [
    { path: '~/.claude/settings.json', purpose: 'Global settings — permissions, allowed tools, MCP servers, hooks' },
    { path: '~/.claude/projects/<hash>/memory/', purpose: 'Project-specific memory files' },
    { path: '~/.claude/keybindings.json', purpose: 'Custom keyboard shortcuts' },
    { path: '~/.claude/CLAUDE.md', purpose: 'Global instructions for all projects' },
    { path: '.claude/settings.json', purpose: 'Project-level settings (in project root)' },
    { path: '.claude/CLAUDE.md', purpose: 'Project-level instructions (in project root)' },
  ],
  settingsKeys: [
    { key: 'permissions', description: 'Tool permission rules — allow, deny, or prompt for specific tools' },
    { key: 'mcpServers', description: 'MCP server configurations — endpoints, auth, enabled tools' },
    { key: 'hooks', description: 'Shell commands that run on events (tool calls, prompts, etc.)' },
    { key: 'model', description: 'Default model to use' },
  ],
}

// ===== PERMISSION MODES =====
export const permissionModes = [
  {
    name: 'Default (Prompt) Mode',
    description: 'The safest mode. Claude asks permission before potentially risky operations.',
    details: [
      'File reads are generally allowed',
      'File writes, edits, and deletes require approval',
      'Shell commands require approval',
      'Web access requires approval',
      'You can approve tools permanently with "Always allow"',
    ],
  },
  {
    name: 'Auto-Allow Mode',
    description: 'Allows safe read-only operations automatically. Asks for writes and destructive actions.',
    details: [
      'Read, Glob, Grep, WebFetch, WebSearch — auto-allowed',
      'Edit, Write, Bash — still require approval',
      'Configure with --allowedTools flag',
      'Can pre-approve specific tools',
      'Good balance of speed and safety',
    ],
  },
  {
    name: 'Dangerously Skip Permissions',
    description: 'Allows ALL operations without any prompting. Use only in trusted sandboxed environments.',
    details: [
      'No permission prompts at all',
      'All tools execute immediately',
      'Only use in: CI/CD pipelines, sandboxed containers, trusted personal projects',
      'NEVER use on production systems or shared machines',
      'Set via --dangerously-skip-permissions flag',
    ],
  },
]

// ===== KEYBOARD SHORTCUTS =====
export const keyboardShortcuts = [
  { shortcut: 'Enter', action: 'Send message / confirm action', category: 'Input' },
  { shortcut: 'Shift + Enter', action: 'Insert new line (requires terminal setup)', category: 'Input' },
  { shortcut: 'Escape', action: 'Cancel current operation / close prompt', category: 'Control' },
  { shortcut: 'Ctrl + C', action: 'Interrupt Claude or exit the session', category: 'Control' },
  { shortcut: 'Up Arrow', action: 'Cycle through previous messages/commands', category: 'Navigation' },
  { shortcut: '/', action: 'Start typing a slash command', category: 'Commands' },
  { shortcut: 'Tab', action: 'Autocomplete slash commands', category: 'Commands' },
  { shortcut: 'y', action: 'Approve a tool permission prompt', category: 'Permissions' },
  { shortcut: 'n', action: 'Deny a tool permission prompt', category: 'Permissions' },
  { shortcut: 'a', action: 'Always allow this tool (permanent for session)', category: 'Permissions' },
]

// ===== PRO TIPS =====
export const tips = [
  {
    title: 'CLAUDE.md is Your Best Friend',
    tip: 'Create a detailed CLAUDE.md with build commands, code style, and architecture. Claude reads it every session — saves you from repeating instructions.',
  },
  {
    title: 'Be Specific in Requests',
    tip: 'Instead of "fix the bug", say "fix the null pointer in auth.js line 42 — the user object is undefined when session expires". More context = better results.',
  },
  {
    title: 'Use /compact Regularly',
    tip: 'Long conversations eat up the context window. Use /compact to summarize and free space. Claude remembers key decisions while freeing up room for new work.',
  },
  {
    title: 'Parallel Sub-Agents',
    tip: 'Claude can launch multiple Explore agents in parallel. Ask it to "search for all usages of X and find the config for Y" and it will parallelize the work.',
  },
  {
    title: 'Git Workflow Integration',
    tip: 'Claude Code handles full git workflows: creating branches, committing with good messages, creating PRs with descriptions, reviewing diffs, and resolving conflicts.',
  },
  {
    title: 'Screenshot Debugging',
    tip: 'Paste or reference screenshot paths. Claude can see images — share error screenshots, UI mockups, or design specs for visual debugging.',
  },
  {
    title: 'Use -p for Scripts',
    tip: 'Use "claude -p" for non-interactive mode. Perfect for CI/CD pipelines, git hooks, or shell scripts that need Claude\'s analysis.',
  },
  {
    title: 'Resume Conversations',
    tip: 'Use --resume to pick up where you left off. Claude remembers the full conversation context from your last session.',
  },
  {
    title: 'Let Claude Read First',
    tip: 'Don\'t paste entire files into chat. Just tell Claude the file path — it will Read the file itself and has better context about line numbers and structure.',
  },
  {
    title: 'Memory for Preferences',
    tip: 'Tell Claude "remember that I prefer TypeScript" or "remember to always use Prettier". It saves these as persistent memories for all future conversations.',
  },
  {
    title: 'Model Switching',
    tip: 'Use /model to switch models mid-conversation. Use Opus for complex tasks, Sonnet for everyday coding, Haiku for quick questions.',
  },
  {
    title: 'Ask for Plans First',
    tip: 'For complex features, ask Claude to "plan" before coding. It will outline the approach, identify files to change, and check for edge cases before writing code.',
  },
]

// ===== MODELS =====
export const models = [
  {
    name: 'Claude Opus 4.6',
    id: 'claude-opus-4-6',
    description: 'Most capable model. Best for complex reasoning, architecture, and difficult bugs.',
    best: 'Complex tasks, planning, multi-file refactoring',
  },
  {
    name: 'Claude Sonnet 4.6',
    id: 'claude-sonnet-4-6',
    description: 'Balanced performance and speed. Great for everyday coding tasks.',
    best: 'General coding, bug fixes, feature development',
  },
  {
    name: 'Claude Haiku 4.5',
    id: 'claude-haiku-4-5-20251001',
    description: 'Fastest model. Best for quick questions and simple tasks.',
    best: 'Quick lookups, simple edits, explanations',
  },
]
