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
      'Multiple agent types: general-purpose, Explore, Plan, claude-code-guide',
      'Agents work autonomously with their own context window',
      'Can run in background for parallel work with run_in_background: true',
      'Agents can be resumed by ID with SendMessage for follow-up work',
      'isolation: "worktree" runs agent in an isolated git worktree copy',
      'Launch multiple agents concurrently in one message for maximum speed',
      'Results returned as a single message when agent completes',
    ],
    example: 'Agent subagent_type="Explore" prompt="Find all API endpoints" run_in_background=true',
  },
  {
    icon: '🌐',
    name: 'WebFetch',
    description: 'Fetch content from URLs — documentation, APIs, web pages.',
    details: [
      'Retrieves full page content from any URL',
      'Great for reading official documentation and API references',
      'Can fetch JSON from REST APIs',
      'Use for checking external resources referenced in code',
      'Only fetches URLs relevant to programming tasks',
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
  // ─── Task Management Tools ───
  {
    icon: '📋',
    name: 'TaskCreate',
    description: 'Create a task to track work items and progress in the current conversation.',
    details: [
      'Creates a named, trackable task with a title and optional description',
      'Helps break complex multi-step work into visible, manageable pieces',
      'Each task gets a unique ID referenced by TaskUpdate, TaskGet, TaskStop',
      'Initial status is "pending" — update to in_progress when work begins',
      'Tasks are scoped to the current conversation (not persisted)',
      'Great for transparency when handling long agentic tasks',
    ],
    example: "TaskCreate title='Implement login' description='Add OAuth + JWT tokens'",
  },
  {
    icon: '🔄',
    name: 'TaskUpdate',
    description: 'Update the status or content of an existing task.',
    details: [
      'Valid statuses: pending → in_progress → completed or failed',
      'Mark as in_progress when starting work, completed when done',
      'Can also update the title or description fields',
      'Provides visible progress tracking for long operations',
      'Call at natural milestones to keep user informed',
    ],
    example: "TaskUpdate id='task_abc' status='completed'",
  },
  {
    icon: '📄',
    name: 'TaskGet',
    description: 'Get the details and current status of a specific task by its ID.',
    details: [
      'Returns task title, description, status, and output',
      'Use the task ID returned by TaskCreate or TaskList',
      'Useful for checking whether a background task has finished',
      'Returns output if the task produced any',
    ],
    example: "TaskGet id='task_abc'",
  },
  {
    icon: '📝',
    name: 'TaskList',
    description: 'List all tasks created in the current conversation.',
    details: [
      'Returns all tasks with their IDs, titles, and statuses',
      'Useful for reviewing progress across a multi-step session',
      'Filter by status to see only pending or completed tasks',
      'Helps identify stale or unfinished work items',
    ],
    example: 'TaskList',
  },
  {
    icon: '⏹️',
    name: 'TaskStop',
    description: 'Stop a currently running background task.',
    details: [
      'Sends a stop signal to a running task by its ID',
      'Use when a task is no longer needed or taking too long',
      'Task status is updated to "stopped" after cancellation',
      'Does not delete the task — history is preserved',
    ],
    example: "TaskStop id='task_abc'",
  },
  {
    icon: '📤',
    name: 'TaskOutput',
    description: 'Read the output produced by a background task.',
    details: [
      'Retrieves stdout/stderr from a running or completed task',
      'Use after TaskGet confirms a background task has finished',
      'Returns output as text that can be analyzed further',
      'Essential when using run_in_background: true with Bash commands',
    ],
    example: "TaskOutput id='task_abc'",
  },
  // ─── Agent Coordination Tools ───
  {
    icon: '❓',
    name: 'AskUserQuestion',
    description: 'Ask the user a question and pause until they respond.',
    details: [
      'Blocks execution until the user provides an answer',
      'Use when requirements are ambiguous or a decision is needed',
      'Preferred over making large assumptions about user intent',
      'Only use for genuine clarifications — not for plan approval (use ExitPlanMode)',
      'Returns the user\'s response as a string',
    ],
    example: "AskUserQuestion question='Should I overwrite the existing migration file?'",
  },
  {
    icon: '💬',
    name: 'SendMessage',
    description: 'Send a follow-up message to a running or previously completed agent.',
    details: [
      'Resume a sub-agent by its ID or name with new instructions',
      'The agent resumes with its full context preserved',
      'Use to chain agent tasks without launching a new agent',
      'More efficient than re-launching — avoids re-reading context',
      'Agent IDs are returned in the result of the Agent tool',
    ],
    example: "SendMessage to='agent_id_123' message='Now focus on the auth module only'",
  },
  {
    icon: '🔦',
    name: 'ToolSearch',
    description: 'Search for and load deferred tools that are not yet available.',
    details: [
      'Some tools are "deferred" and only available after loading',
      'Search by keyword or use select:ToolName for exact matches',
      'Returns the full JSON schema of matching tools so they can be called',
      'Required before calling any mcp__* browser automation tools',
      'Use "select:ToolName1,ToolName2" to load multiple tools at once',
    ],
    example: "ToolSearch query='select:mcp__claude-in-chrome__computer' max_results=1",
  },
  // ─── Plan Mode Tools ───
  {
    icon: '📐',
    name: 'EnterPlanMode',
    description: 'Switch Claude into plan mode — research and design without executing changes.',
    details: [
      'Claude can only take READ-ONLY actions in plan mode',
      'All edits, writes, and destructive commands are blocked',
      'Claude explores the codebase, asks questions, and writes a plan file',
      'Plan file is saved to .claude/plans/ for review before execution',
      'Ideal for complex features where you want to review strategy first',
      'Follows a 5-phase workflow: understand → design → review → plan → exit',
    ],
    example: 'EnterPlanMode',
  },
  {
    icon: '✅',
    name: 'ExitPlanMode',
    description: 'Exit plan mode and signal the plan is ready for user review and approval.',
    details: [
      'Signals that planning is complete and the plan file is ready',
      'User sees the plan and decides whether to approve or request changes',
      'Only approve — do not execute — until user explicitly approves the plan',
      'After approval, Claude switches back to normal execution mode',
      'Plan file path is returned so users can review it',
    ],
    example: 'ExitPlanMode allowedPrompts=[{tool:"Bash", prompt:"run tests"}]',
  },
  // ─── Worktree Tools ───
  {
    icon: '🌿',
    name: 'EnterWorktree',
    description: 'Create an isolated git worktree for safe, independent development.',
    details: [
      'Creates a temporary copy of the repo in a new git worktree',
      'Changes in the worktree don\'t affect the main working directory',
      'Ideal for risky experiments, large refactors, or parallel features',
      'The Agent tool\'s isolation: "worktree" parameter uses this internally',
      'Worktree is auto-cleaned up if the agent makes no changes',
      'If changes are made, the worktree path and branch are returned',
    ],
    example: 'EnterWorktree',
  },
  {
    icon: '🌿',
    name: 'ExitWorktree',
    description: 'Exit the current git worktree and return to the main directory.',
    details: [
      'Exits the isolated worktree context',
      'Worktree is automatically cleaned up if no changes were committed',
      'If changes exist, the branch and path are preserved for later merge',
      'Always call ExitWorktree when done with isolated work',
    ],
    example: 'ExitWorktree',
  },
  // ─── MCP Resource Tools ───
  {
    icon: '📡',
    name: 'ListMcpResourcesTool',
    description: 'List all resources available from connected MCP servers.',
    details: [
      'MCP servers can expose "resources" in addition to tools',
      'Resources are data endpoints (files, configs, API data) with stable URIs',
      'Returns a list of resource URIs and their descriptions',
      'Use before ReadMcpResourceTool to discover available resources',
    ],
    example: 'ListMcpResourcesTool',
  },
  {
    icon: '📡',
    name: 'ReadMcpResourceTool',
    description: 'Read the content of a specific MCP resource by its URI.',
    details: [
      'Fetches data from an MCP resource endpoint',
      'Resources can be files, database records, API responses, or configs',
      'URI format is defined by the MCP server (e.g., "db://table/users")',
      'Returns structured content that Claude can analyze',
    ],
    example: 'ReadMcpResourceTool uri="db://table/users"',
  },
  // ─── Cron / Scheduling Tools ───
  {
    icon: '⏰',
    name: 'CronCreate',
    description: 'Schedule a task to run automatically on a recurring interval.',
    details: [
      'Accepts a cron expression (e.g., "*/5 * * * *" for every 5 minutes)',
      'The task runs the specified command on schedule',
      'Returns a cron ID for management with CronDelete',
      'Use for: automated commits, periodic health checks, scheduled reports',
      'Sessions must remain active for cron tasks to execute',
    ],
    example: "CronCreate expression='*/10 * * * *' command='/commit'",
  },
  {
    icon: '🗑️',
    name: 'CronDelete',
    description: 'Delete a scheduled cron task by its ID.',
    details: [
      'Permanently removes the scheduled task',
      'Use the ID returned by CronCreate or CronList',
      'Stops future executions immediately',
    ],
    example: "CronDelete id='cron_123'",
  },
  {
    icon: '⏰',
    name: 'CronList',
    description: 'List all currently active scheduled cron tasks.',
    details: [
      'Returns all cron tasks with their IDs, expressions, and commands',
      'Shows next scheduled run time',
      'Use to audit or review automated tasks before removing them',
    ],
    example: 'CronList',
  },
  // ─── Automation ───
  {
    icon: '🔌',
    name: 'RemoteTrigger',
    description: 'Trigger Claude actions from external systems or webhooks.',
    details: [
      'Allows external systems (CI/CD, webhooks, cron services) to trigger Claude',
      'Returns a trigger endpoint URL that external services can call',
      'Useful for: automated code reviews on PR, CI failure analysis, deploy notifications',
      'Triggered actions run with the same permissions as the current session',
    ],
    example: 'RemoteTrigger event="pull_request" action="Review this PR for issues"',
  },
]

// ===== SLASH COMMANDS (Detailed) =====
export const slashCommands = [
  { command: '/help', description: 'Get help with using Claude Code features and capabilities', category: 'Info', example: '/help' },
  { command: '/clear', description: 'Clear the entire conversation history and start a fresh session', category: 'Session', example: '/clear' },
  { command: '/compact', description: 'Compress conversation to save context window space. Optionally provide custom instructions for the summary', category: 'Session', example: '/compact focus on the auth refactor decisions' },
  { command: '/config', description: 'Open and modify Claude Code configuration settings', category: 'Settings', example: '/config' },
  { command: '/cost', description: 'Display detailed token usage and estimated cost for the current session', category: 'Info', example: '/cost' },
  { command: '/doctor', description: 'Run diagnostics to check your Claude Code installation health', category: 'Info', example: '/doctor' },
  { command: '/init', description: 'Create a new CLAUDE.md file in your project root with starter conventions', category: 'Project', example: '/init' },
  { command: '/login', description: 'Switch between Anthropic accounts or re-authenticate', category: 'Auth', example: '/login' },
  { command: '/logout', description: 'Sign out from your current Anthropic account', category: 'Auth', example: '/logout' },
  { command: '/memory', description: 'Open and edit your Claude Code persistent memory files', category: 'Memory', example: '/memory' },
  { command: '/model', description: 'Switch between Claude models — Opus (most capable), Sonnet (balanced), Haiku (fastest)', category: 'Settings', example: '/model claude-opus-4-6' },
  { command: '/permissions', description: 'View and manage which tools are allowed or blocked', category: 'Settings', example: '/permissions' },
  { command: '/review', description: 'Review all code changes in the current project (like a code review)', category: 'Project', example: '/review' },
  { command: '/status', description: 'Show current session info — model, tokens used, project context', category: 'Info', example: '/status' },
  { command: '/terminal-setup', description: 'Install shell integration for enhanced terminal features (Shift+Enter support)', category: 'Settings', example: '/terminal-setup' },
  { command: '/vim', description: 'Toggle vim-style keybindings for the input editor', category: 'Settings', example: '/vim' },
  { command: '/fast', description: 'Toggle fast mode — same model with faster output speed', category: 'Settings', example: '/fast' },
  { command: '/bug', description: 'Report a bug or issue with Claude Code directly to Anthropic', category: 'Info', example: '/bug' },
  { command: '/pr-comments', description: 'Fetch and display comments from the current pull request', category: 'Project', example: '/pr-comments' },
  { command: '/release-notes', description: 'Generate or view release notes for recent changes', category: 'Project', example: '/release-notes' },
]

// ===== SKILLS (Detailed) =====
export const skills = [
  {
    name: '/commit',
    invocation: '/commit',
    icon: '\uD83D\uDCE6',
    color: 'green',
    description: 'Create a well-formatted git commit',
    details: 'Analyzes staged and unstaged changes, drafts a descriptive commit message following the repo\'s style, stages relevant files, and creates the commit. Includes Co-Authored-By tag. Never amends existing commits unless asked.',
    steps: ['Reads git status & diff', 'Drafts commit message', 'Stages files', 'Creates commit'],
    example: '/commit',
    tags: ['git', 'automation', 'workflow'],
  },
  {
    name: '/review-pr',
    invocation: '/review-pr [PR-number]',
    icon: '\uD83D\uDD0D',
    color: 'blue',
    description: 'Review a pull request',
    details: 'Fetches PR details using GitHub CLI (gh), analyzes all changes across commits, checks for bugs, style issues, and improvements. Provides structured feedback with code suggestions.',
    steps: ['Fetches PR via gh CLI', 'Analyzes all commits', 'Checks bugs & style', 'Posts feedback'],
    example: '/review-pr 123',
    tags: ['github', 'code-review', 'quality'],
  },
  {
    name: '/claude-api',
    invocation: '/claude-api',
    icon: '\u26A1',
    color: 'purple',
    description: 'Build apps with the Claude API or Anthropic SDK',
    details: 'Triggers when code imports anthropic or @anthropic-ai/sdk. Helps with Claude API usage, tool use, Anthropic SDK patterns, and Agent SDK development. Does NOT trigger for other AI SDKs.',
    steps: ['Detects SDK import', 'Loads API knowledge', 'Guides implementation', 'Validates patterns'],
    example: '/claude-api',
    tags: ['api', 'sdk', 'development'],
  },
  {
    name: '/simplify',
    invocation: '/simplify',
    icon: '\u2728',
    color: 'pink',
    description: 'Review changed code for quality and efficiency',
    details: 'Examines recently changed code for reuse opportunities, code quality issues, and efficiency improvements. Automatically fixes any problems found.',
    steps: ['Scans changed files', 'Finds reuse opportunities', 'Checks quality', 'Auto-fixes issues'],
    example: '/simplify',
    tags: ['refactor', 'quality', 'cleanup'],
  },
  {
    name: '/loop',
    invocation: '/loop [interval] [command]',
    icon: '\uD83D\uDD04',
    color: 'orange',
    description: 'Run a command on a recurring interval',
    details: 'Sets up a recurring task — e.g., "/loop 5m /commit" runs /commit every 5 minutes. Defaults to 10-minute intervals. Great for polling deploy status or running periodic checks.',
    steps: ['Set interval (default 10m)', 'Pick a command', 'Runs automatically', 'Repeats on schedule'],
    example: '/loop 5m /commit',
    tags: ['automation', 'scheduling', 'recurring'],
  },
  {
    name: '/keybindings-help',
    invocation: '/keybindings-help',
    icon: '\u2328\uFE0F',
    color: 'cyan',
    description: 'Customize keyboard shortcuts',
    details: 'Helps configure ~/.claude/keybindings.json — rebind keys, add chord bindings, change the submit key, and customize all keyboard shortcuts in Claude Code.',
    steps: ['Reads current bindings', 'Shows available keys', 'Edits keybindings.json', 'Applies changes'],
    example: '/keybindings-help',
    tags: ['config', 'keyboard', 'customization'],
  },
]

// ===== AGENT TYPES (Detailed) =====
export const agentTypes = [
  {
    name: 'General Purpose',
    description: 'The default agent for complex, multi-step tasks.',
    details: [
      'Has access to ALL tools (Read, Edit, Write, Bash, Grep, Glob, WebFetch, WebSearch, Agent, etc.)',
      'Best for: researching complex questions, multi-file code changes, executing multi-step tasks',
      'Use when search may require multiple rounds of exploration',
      'Can be run in background for parallel work',
      'Supports resuming with agent ID and SendMessage for follow-up',
      'Use when other specialized agents are insufficient',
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
      'Faster than general-purpose for pure exploration tasks',
      'Use with multiple parallel Explore agents for broad research',
    ],
  },
  {
    name: 'Plan',
    description: 'Software architect agent for designing implementation plans.',
    details: [
      'Tools: All tools EXCEPT Agent, Edit, Write, NotebookEdit',
      'Read-only — designs plans without implementing',
      'Returns step-by-step implementation plans',
      'Identifies critical files, utilities to reuse, and architectural trade-offs',
      'Best for: planning complex features before coding',
      'Use in the Design phase of the 5-phase plan mode workflow',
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
      'Use when user asks "Can Claude...", "How do I..." about Claude features',
      'Check for a running instance before launching — use SendMessage to continue it',
    ],
  },
  {
    name: 'statusline-setup',
    description: 'Configure the Claude Code status line setting.',
    details: [
      'Tools: Read, Edit',
      'Specialized for status line configuration',
      'Modifies settings files for status display customization',
      'Use when user asks to set up or change the Claude Code status bar',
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
  'Memory files must not exceed 200 lines in MEMORY.md index to avoid truncation',
  'Always include Why: and How to apply: lines in feedback memories for context',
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
    'Environment setup steps',
    'How to run database migrations or seed data',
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
    name: 'Browser Automation (claude-in-chrome)',
    description: 'Control Chrome browser — take screenshots, click, type, navigate, read pages.',
    tools: ['computer', 'navigate', 'find', 'form_input', 'read_page', 'javascript_tool', 'tabs_context_mcp', 'gif_creator'],
  },
  {
    name: 'Custom MCP Servers',
    description: 'You can add your own MCP servers for databases, APIs, internal tools, and more. Configure in .claude/settings.json.',
    tools: ['Any custom tools you define'],
  },
]

export const mcpDescription = 'Model Context Protocol (MCP) allows Claude Code to connect to external services. MCP servers expose tools that Claude can call, extending its capabilities beyond the built-in tools.'

export const mcpConfigExample = `// .claude/settings.json
{
  "mcpServers": {
    "my-db": {
      "command": "npx",
      "args": ["@mycompany/db-mcp-server"],
      "env": { "DB_URL": "postgres://..." }
    },
    "filesystem": {
      "command": "npx",
      "args": ["@modelcontextprotocol/server-filesystem", "/home/user/docs"]
    }
  }
}`

// ===== HOOKS =====
export const hooksInfo = {
  description: 'Hooks are shell commands that execute automatically in response to Claude Code events. They run as part of your workflow and their output is treated as user feedback.',
  types: [
    {
      name: 'user-prompt-submit-hook',
      description: 'Runs when you submit a prompt. Can validate or transform your input before Claude processes it. Return non-zero to block.',
    },
    {
      name: 'PreToolCall',
      description: 'Runs before any tool is called. Can inspect the tool name and parameters, and block the call by returning non-zero exit code.',
    },
    {
      name: 'PostToolCall',
      description: 'Runs after any tool completes. Receives the tool result. Use for auto-formatting after file edits or logging tool usage.',
    },
    {
      name: 'Stop',
      description: 'Runs when Claude finishes responding. Good for cleanup tasks, notifications, or running tests after a session.',
    },
    {
      name: 'SubagentStop',
      description: 'Runs when a sub-agent completes its task. Useful for coordinating parallel agent results or triggering follow-up actions.',
    },
  ],
  useCases: [
    'Auto-format code after every file write (e.g., run prettier)',
    'Run linting after edits to catch errors immediately',
    'Validate commits before they\'re created',
    'Log all tool usage for audit trails',
    'Block certain operations in production directories',
    'Auto-run tests after code changes',
    'Send Slack notifications when long tasks complete',
    'Enforce coding standards on every edit',
  ],
  configLocation: 'Configure hooks in your Claude Code settings file (~/.claude/settings.json or project .claude/settings.json)',
  configExample: `// .claude/settings.json
{
  "hooks": {
    "PostToolCall": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npm run lint --fix" }]
      }
    ]
  }
}`,
}

// ===== CLI FLAGS =====
export const cliFlags = [
  { flag: 'claude', description: 'Launch Claude Code in interactive mode', category: 'Basic' },
  { flag: 'claude "your task"', description: 'Start with an initial prompt/task', category: 'Basic' },
  { flag: 'claude -p "prompt"', description: 'Non-interactive / print mode — runs once and exits. Great for scripts and CI/CD', category: 'Basic' },
  { flag: '--add-dir <path>', description: 'Add an additional working directory Claude can access (besides the current directory)', category: 'Basic' },
  { flag: '--no-git', description: 'Disable git integration — Claude won\'t read git history or make commits', category: 'Basic' },
  { flag: '--yes / -y', description: 'Auto-confirm all yes/no prompts — useful for fully automated scripts', category: 'Basic' },
  { flag: '--model <model>', description: 'Choose model: claude-opus-4-6, claude-sonnet-4-6, claude-haiku-4-5-20251001', category: 'Model' },
  { flag: '--thinking', description: 'Enable extended thinking mode for deeper reasoning on complex tasks', category: 'Model' },
  { flag: '--allowedTools <tools>', description: 'Pre-approve specific tools to skip permission prompts (comma-separated)', category: 'Permissions' },
  { flag: '--disallowedTools <tools>', description: 'Block specific tools from being used in this session', category: 'Permissions' },
  { flag: '--permission-mode', description: 'Set permission mode: default, acceptEdits, bypassPermissions', category: 'Permissions' },
  { flag: '--dangerously-skip-permissions-prompt', description: 'Skip ALL permission prompts. Only use in sandboxed environments', category: 'Permissions' },
  { flag: '--resume', description: 'Resume the most recent conversation', category: 'Session' },
  { flag: '--resume <session-id>', description: 'Resume a specific conversation by ID', category: 'Session' },
  { flag: '--continue', description: 'Continue the most recent conversation (alias for --resume)', category: 'Session' },
  { flag: '--output-format json', description: 'Output in JSON format (useful with -p for scripting)', category: 'Output' },
  { flag: '--output-format stream-json', description: 'Stream output as newline-delimited JSON events in real time', category: 'Output' },
  { flag: '--verbose', description: 'Show detailed output including all tool calls and responses', category: 'Output' },
  { flag: '--max-turns <n>', description: 'Limit the number of agentic turns in -p mode', category: 'Limits' },
  { flag: '--max-tokens <n>', description: 'Override the maximum tokens per response', category: 'Limits' },
  { flag: '--system-prompt <text>', description: 'Add a custom system prompt (only works with -p)', category: 'Advanced' },
  { flag: '--ide', description: 'Connect to a running IDE extension (VS Code, JetBrains) for inline chat', category: 'Advanced' },
  { flag: '--port <n>', description: 'Start Claude Code as an API server on the specified port', category: 'Advanced' },
]

// ===== IDE INTEGRATION =====
export const ideIntegration = {
  description: 'Claude Code integrates with popular IDEs for a seamless coding experience.',
  ides: [
    {
      name: 'VS Code',
      features: [
        'Claude Code extension available in VS Code marketplace',
        'Inline chat within your editor — ask questions about selected code',
        'See file changes in real-time as Claude edits them',
        'Terminal panel integration — Claude runs in a VS Code terminal',
        'Diagnostics and error reporting via MCP (getDiagnostics tool)',
        'Code execution support via IDE MCP server',
        'Use --ide flag or install the extension for automatic integration',
      ],
    },
    {
      name: 'JetBrains IDEs',
      features: [
        'Plugin available for IntelliJ, WebStorm, PyCharm, Rider, etc.',
        'Terminal integration within the IDE',
        'File sync — see changes as Claude makes them in the editor',
        'Works with the IDE\'s built-in terminal',
        'Install from JetBrains Marketplace: search "Claude Code"',
      ],
    },
    {
      name: 'Terminal',
      features: [
        'Works in any terminal emulator (iTerm2, Windows Terminal, etc.)',
        'Shell integration via /terminal-setup for enhanced features',
        'Shift+Enter support for multiline input after shell integration',
        'Works over SSH for remote development on servers',
        'Full feature parity — no functionality lost vs. IDE integrations',
      ],
    },
  ],
}

// ===== CONFIGURATION =====
export const configDetails = {
  description: 'Claude Code stores its configuration in the ~/.claude/ directory.',
  structure: [
    { path: '~/.claude/settings.json', purpose: 'Global settings — permissions, allowed tools, MCP servers, hooks, default model' },
    { path: '~/.claude/projects/<hash>/memory/', purpose: 'Project-specific memory files (auto-created per project)' },
    { path: '~/.claude/keybindings.json', purpose: 'Custom keyboard shortcuts — rebind any key' },
    { path: '~/.claude/CLAUDE.md', purpose: 'Global instructions applied to ALL projects' },
    { path: '.claude/settings.json', purpose: 'Project-level settings (in project root, overrides global)' },
    { path: '.claude/settings.local.json', purpose: 'Local-only project settings — add to .gitignore' },
    { path: '.claude/CLAUDE.md', purpose: 'Project-level instructions (in project root)' },
    { path: '.claudeignore', purpose: 'Files and folders Claude should ignore (like .gitignore syntax)' },
  ],
  settingsKeys: [
    { key: 'permissions', description: 'Tool permission rules — allow, deny, or prompt for specific tools' },
    { key: 'mcpServers', description: 'MCP server configurations — endpoints, auth, enabled tools' },
    { key: 'hooks', description: 'Shell commands that run on events (tool calls, prompts, etc.)' },
    { key: 'model', description: 'Default model to use for all sessions' },
    { key: 'env', description: 'Environment variables injected into every session' },
    { key: 'includeCoAuthoredBy', description: 'Whether to include Co-Authored-By in git commits (default: true)' },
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
      'You can approve tools permanently with "Always allow" in the session',
      'Recommended for production machines and shared environments',
    ],
  },
  {
    name: 'Auto-Allow Mode (acceptEdits)',
    description: 'Allows safe read-only operations automatically. Asks for writes and destructive actions.',
    details: [
      'Read, Glob, Grep, WebFetch, WebSearch — auto-allowed',
      'Edit, Write, Bash — still require approval',
      'Configure with --permission-mode=acceptEdits flag',
      'Can pre-approve specific tools with --allowedTools',
      'Good balance of speed and safety for trusted projects',
    ],
  },
  {
    name: 'Dangerously Skip Permissions',
    description: 'Allows ALL operations without any prompting. Use only in trusted sandboxed environments.',
    details: [
      'No permission prompts at all — all tools execute immediately',
      'Only use in: CI/CD pipelines, sandboxed containers, trusted personal projects',
      'NEVER use on production systems or shared machines',
      'Set via --dangerously-skip-permissions-prompt flag',
      'Or set permission-mode: "bypassPermissions" in settings.json',
    ],
  },
]

// ===== KEYBOARD SHORTCUTS =====
export const keyboardShortcuts = [
  { shortcut: 'Enter', action: 'Send message / confirm action', category: 'Input' },
  { shortcut: 'Shift + Enter', action: 'Insert new line (requires /terminal-setup)', category: 'Input' },
  { shortcut: 'Ctrl + C', action: 'Interrupt Claude or cancel current operation', category: 'Control' },
  { shortcut: 'Escape', action: 'Cancel current operation / dismiss prompt', category: 'Control' },
  { shortcut: 'Ctrl + L', action: 'Clear the terminal screen (like /clear)', category: 'Control' },
  { shortcut: 'Ctrl + Z', action: 'Suspend Claude Code process (resume with fg)', category: 'Control' },
  { shortcut: 'Up Arrow', action: 'Cycle through previous messages/commands in history', category: 'Navigation' },
  { shortcut: 'Down Arrow', action: 'Navigate forward through command history', category: 'Navigation' },
  { shortcut: 'Ctrl + A', action: 'Jump to beginning of current input line', category: 'Navigation' },
  { shortcut: 'Ctrl + E', action: 'Jump to end of current input line', category: 'Navigation' },
  { shortcut: '/', action: 'Start typing a slash command', category: 'Commands' },
  { shortcut: 'Tab', action: 'Autocomplete slash commands and file paths', category: 'Commands' },
  { shortcut: '!', action: 'Prefix to run a shell command directly without Claude interpreting it', category: 'Commands' },
  { shortcut: 'y', action: 'Approve a tool permission prompt', category: 'Permissions' },
  { shortcut: 'n', action: 'Deny a tool permission prompt', category: 'Permissions' },
  { shortcut: 'a', action: 'Always allow this tool (permanent for session)', category: 'Permissions' },
  { shortcut: 'd', action: 'Always deny this tool (permanent for session)', category: 'Permissions' },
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
  {
    title: 'Use ! for Quick Shell Commands',
    tip: 'Prefix any message with ! to run it as a shell command directly. "! git status" runs git status immediately without Claude interpreting it.',
  },
  {
    title: 'Task Tracking for Long Sessions',
    tip: 'For complex multi-step work, ask Claude to use TaskCreate to track progress. You get a visible checklist that updates as work completes.',
  },
  {
    title: 'Use Worktrees for Risky Changes',
    tip: 'For large refactors or experiments, ask Claude to work in a worktree (Agent with isolation: "worktree"). Changes are isolated until you\'re ready to merge.',
  },
  {
    title: 'Chain -p Commands in Scripts',
    tip: 'Combine claude -p with pipes: "git diff | claude -p \'Summarize these changes\'" or "cat error.log | claude -p \'What is causing this error?\'"',
  },
  {
    title: 'Set Up .claudeignore',
    tip: 'Create a .claudeignore file to exclude build artifacts, node_modules, and secrets from Claude\'s view. Like .gitignore — keeps context clean and focused.',
  },
  {
    title: 'MCP Servers for Team Tools',
    tip: 'Connect your team\'s tools (Slack, Jira, internal APIs) via MCP servers. Claude can then read Jira tickets, send Slack messages, and query your databases.',
  },
  {
    title: 'Use Hooks for Auto-Formatting',
    tip: 'Set up a PostToolCall hook to run "prettier --write" after every file edit. Claude\'s changes will be automatically formatted without any extra commands.',
  },
  {
    title: 'Multi-line Input with Shift+Enter',
    tip: 'Run /terminal-setup once to enable Shift+Enter for newlines. Then you can write multi-paragraph prompts directly in the terminal.',
  },
]

// ===== MODELS =====
export const models = [
  {
    name: 'Claude Opus 4.6',
    id: 'claude-opus-4-6',
    description: 'Most capable model. Best for complex reasoning, architecture, and difficult bugs.',
    best: 'Complex tasks, planning, multi-file refactoring',
    contextWindow: '200K tokens',
    notes: 'Slower than Sonnet but significantly more capable for hard problems',
  },
  {
    name: 'Claude Sonnet 4.6',
    id: 'claude-sonnet-4-6',
    description: 'Balanced performance and speed. Great for everyday coding tasks.',
    best: 'General coding, bug fixes, feature development',
    contextWindow: '200K tokens',
    notes: 'Default model for Claude Code — best balance of speed and quality',
  },
  {
    name: 'Claude Haiku 4.5',
    id: 'claude-haiku-4-5-20251001',
    description: 'Fastest model. Best for quick questions and simple tasks.',
    best: 'Quick lookups, simple edits, explanations',
    contextWindow: '200K tokens',
    notes: 'Sub-agents often use Haiku for exploration tasks to save cost and time',
  },
]

// ===== TASK MANAGEMENT =====
export const taskManagementInfo = {
  description: 'Claude Code includes built-in task tracking tools to manage progress during long, multi-step conversations. Tasks provide transparency and help organize complex work.',
  tools: [
    { name: 'TaskCreate', description: 'Create a new task with a title and description', example: "TaskCreate title='Write unit tests' description='Cover auth module'" },
    { name: 'TaskUpdate', description: 'Update a task\'s status (pending → in_progress → completed)', example: "TaskUpdate id='task_1' status='completed'" },
    { name: 'TaskGet', description: 'Get details and current status of a task by ID', example: "TaskGet id='task_1'" },
    { name: 'TaskList', description: 'List all tasks in the current conversation', example: 'TaskList' },
    { name: 'TaskStop', description: 'Stop a running background task', example: "TaskStop id='task_1'" },
    { name: 'TaskOutput', description: 'Read output from a background task', example: "TaskOutput id='task_1'" },
  ],
  lifecycle: [
    { status: 'pending', description: 'Task created but not yet started' },
    { status: 'in_progress', description: 'Work is actively happening on this task' },
    { status: 'completed', description: 'Task finished successfully' },
    { status: 'failed', description: 'Task encountered an error and stopped' },
    { status: 'stopped', description: 'Task was manually cancelled via TaskStop' },
  ],
  useCases: [
    'Break large features into tracked, visible steps',
    'Monitor the progress of long-running agentic sessions',
    'Coordinate parallel background tasks from multiple agents',
    'Provide a checklist that updates in real time for the user',
    'Identify stalled or failed work items in complex workflows',
  ],
}

// ===== PLAN MODE =====
export const planModeInfo = {
  description: 'Plan Mode is a special operating mode where Claude researches and designs a solution before executing any changes. Claude asks you to approve the plan before touching any files.',
  phases: [
    { phase: '1 — Initial Understanding', description: 'Claude uses Explore agents to read code, understand the codebase, and ask clarifying questions. NO edits are made.' },
    { phase: '2 — Design', description: 'Claude uses Plan agents to design the implementation approach, identify trade-offs, and consider alternatives.' },
    { phase: '3 — Review', description: 'Claude reads critical files identified during design, verifies alignment with your request, and asks any remaining questions.' },
    { phase: '4 — Write Plan', description: 'Claude writes a concise, actionable plan file at .claude/plans/. The plan includes context, steps, files to modify, and verification steps.' },
    { phase: '5 — Exit Plan Mode', description: 'Claude calls ExitPlanMode to present the plan for your review. You approve, reject, or request changes. Only then does execution begin.' },
  ],
  tools: [
    { name: 'EnterPlanMode', description: 'Switches Claude into plan-only mode. All file edits and destructive commands are blocked until ExitPlanMode is called.' },
    { name: 'ExitPlanMode', description: 'Signals the plan is ready. Presents the plan file to the user for approval. Returns to normal mode after approval.' },
  ],
  whenToUse: [
    'Large, complex features touching many files',
    'Refactors that could break existing functionality',
    'Any change where you want to review the strategy before execution',
    'When working with an unfamiliar codebase',
    'Any time the cost of a mistake is high',
  ],
  planFileStructure: `# Plan: Feature Name

## Context
Why this change is needed and what it accomplishes.

## Files to Modify
- src/components/Auth.jsx — add OAuth flow
- src/api/auth.js — add token refresh logic

## Implementation Steps
1. Step one...
2. Step two...

## Verification
- Run: npm test
- Check: login flow works end-to-end`,
}

// ===== WORKTREES =====
export const worktreesInfo = {
  description: 'Git worktrees let Claude work in an isolated copy of your repository. Changes in the worktree don\'t affect your main working directory until you\'re ready to merge.',
  tools: [
    { name: 'EnterWorktree', description: 'Creates a temporary git worktree — an isolated copy of the repo on a new branch.' },
    { name: 'ExitWorktree', description: 'Exits the worktree. Auto-cleaned if no changes; otherwise branch/path are preserved for merging.' },
  ],
  useCases: [
    'Safe large-scale refactors without risking the main branch',
    'Experimenting with architectural changes before committing',
    'Running multiple independent features in parallel via separate agents',
    'Isolating breaking changes until tests pass',
    'Code reviews — check out a PR in a worktree without switching branches',
  ],
  agentIsolation: 'The Agent tool supports isolation: "worktree" parameter. This automatically creates a worktree for the agent to work in. If no changes are committed, the worktree is auto-cleaned. If changes are made, the branch name and path are returned so you can review and merge.',
  workflow: [
    'Ask Claude to use a worktree for the change',
    'Claude creates an isolated copy on a new branch',
    'All edits happen in the worktree — your main branch is untouched',
    'Review changes in the worktree before merging',
    'Merge the worktree branch when satisfied',
  ],
}

// ===== COMMON WORKFLOWS =====
export const workflows = [
  {
    name: 'Git Commit Workflow',
    icon: '📦',
    description: 'From staged changes to a well-formatted commit',
    steps: [
      { step: 'Stage changes', description: 'Stage the files you want to commit or ask Claude to identify relevant changes', example: 'git add -p' },
      { step: 'Ask Claude to commit', description: 'Invoke the /commit skill — Claude will analyze diffs and draft a descriptive message', example: '/commit' },
      { step: 'Review the message', description: 'Claude shows the staged files and proposed commit message for your approval' },
      { step: 'Commit is created', description: 'Claude runs git commit with the message including Co-Authored-By tag' },
    ],
    tips: [
      'Run /commit after every logical unit of work, not at the end of the day',
      'Claude follows your repo\'s existing commit style if it reads recent history first',
      'Use /commit -m "override message" to suggest your own message',
    ],
  },
  {
    name: 'Bug Fixing Workflow',
    icon: '🐛',
    description: 'From error report to verified fix',
    steps: [
      { step: 'Describe the bug clearly', description: 'Include: what happens, what you expected, reproduction steps, and any error messages', example: '"Login fails with TypeError: Cannot read property email of undefined on line 42 of auth.js"' },
      { step: 'Share context', description: 'Reference the file path, line number, and relevant code. Paste screenshots of errors if helpful.' },
      { step: 'Claude reads the file', description: 'Claude uses Read to inspect the file with full line numbers and surrounding context' },
      { step: 'Fix is applied', description: 'Claude uses Edit for precise targeted fixes — not rewriting unrelated code' },
      { step: 'Verify the fix', description: 'Ask Claude to run the relevant tests or check related edge cases', example: 'npm test -- --grep "auth"' },
    ],
    tips: [
      'Paste error stack traces — Claude analyzes them directly',
      'Say "don\'t refactor anything else, just fix the bug" to keep scope tight',
      'Ask Claude to explain the root cause, not just apply the fix',
    ],
  },
  {
    name: 'New Feature Workflow',
    icon: '✨',
    description: 'From feature idea to working implementation',
    steps: [
      { step: 'Ask Claude to plan first', description: 'For any feature touching more than 2 files, ask for a plan before coding', example: '"Plan how to add OAuth login to this app"' },
      { step: 'Review the plan', description: 'Read through the plan file Claude writes — check files, steps, and approach' },
      { step: 'Approve and implement', description: 'Once happy with the plan, tell Claude to proceed. It implements step by step.' },
      { step: 'Run tests', description: 'Claude runs tests after implementation. Fix any failures before moving on.', example: 'npm test' },
      { step: 'Commit and PR', description: 'Use /commit to create a commit, then use /review-pr or gh pr create for the PR', example: '/commit' },
    ],
    tips: [
      'Tell Claude your project\'s conventions upfront or put them in CLAUDE.md',
      'Review each file change — don\'t blindly approve large edits',
      'For UI features, share a screenshot or mockup for Claude to match',
    ],
  },
  {
    name: 'Code Review Workflow',
    icon: '🔍',
    description: 'Review PRs and staged changes thoroughly',
    steps: [
      { step: 'Review current changes', description: 'Ask Claude to review all uncommitted or staged changes', example: '/review' },
      { step: 'Review a specific PR', description: 'Use the /review-pr skill with a PR number', example: '/review-pr 123' },
      { step: 'Ask targeted questions', description: 'Ask about specific files: "Are there any security issues in auth.js?"' },
      { step: 'Apply suggestions', description: 'Claude can apply its own suggestions immediately if you approve' },
    ],
    tips: [
      '/review checks everything: bugs, style, tests, security, performance',
      'Say "focus on security" or "focus on performance" for targeted reviews',
      'Claude can also write the PR description for you',
    ],
  },
  {
    name: 'Refactoring Workflow',
    icon: '🔧',
    description: 'Clean up code safely without breaking functionality',
    steps: [
      { step: 'Define scope clearly', description: 'Tell Claude exactly what to refactor and what NOT to touch', example: '"Refactor auth.js only — extract the token logic into a helper. Don\'t touch anything else."' },
      { step: 'Use a worktree for safety', description: 'Ask Claude to work in an isolated worktree so main stays clean', example: '"Use a worktree for this refactor"' },
      { step: 'Run tests first', description: 'Establish a test baseline before any changes', example: 'npm test' },
      { step: 'Refactor incrementally', description: 'One function or module at a time — run tests after each step' },
      { step: 'Compare and merge', description: 'Review the diff from the worktree before merging into main' },
    ],
    tips: [
      'Always run tests before and after to confirm nothing broke',
      'Ask Claude to explain what it changed and why',
      'Use /simplify after refactoring to check for further improvements',
    ],
  },
  {
    name: 'CI/CD Automation Workflow',
    icon: '🚀',
    description: 'Use Claude non-interactively in pipelines',
    steps: [
      { step: 'Use -p flag for non-interactive mode', description: 'Run Claude from shell scripts or CI steps', example: 'claude -p "Review this diff for breaking changes" --output-format json' },
      { step: 'Pipe input to Claude', description: 'Combine Claude with standard Unix tools', example: 'git diff HEAD~1 | claude -p "Summarize changes for changelog"' },
      { step: 'Set permissions for automation', description: 'Use --dangerously-skip-permissions-prompt in sandboxed CI environments' },
      { step: 'Parse JSON output', description: 'With --output-format json, pipe Claude output to jq for scripting', example: 'claude -p "..." --output-format json | jq .result' },
    ],
    tips: [
      'Always set ANTHROPIC_API_KEY as a CI secret — never hardcode it',
      'Use --max-turns to cap token usage in automated pipelines',
      'Test your -p prompts locally before adding them to CI',
    ],
  },
]

// ===== ENVIRONMENT VARIABLES =====
export const envVars = [
  { name: 'ANTHROPIC_API_KEY', description: 'Your Anthropic API key. Required for authentication. Set once in your shell profile.', required: true, example: 'export ANTHROPIC_API_KEY=sk-ant-...', category: 'Auth' },
  { name: 'ANTHROPIC_BASE_URL', description: 'Override the API endpoint. Use for proxies, custom gateways, or local model servers.', required: false, example: 'export ANTHROPIC_BASE_URL=https://your-proxy.com', category: 'Auth' },
  { name: 'CLAUDE_CODE_MAX_OUTPUT_TOKENS', description: 'Override the maximum tokens per Claude response. Useful for very long code generation tasks.', required: false, example: 'export CLAUDE_CODE_MAX_OUTPUT_TOKENS=8192', category: 'Model' },
  { name: 'MAX_THINKING_TOKENS', description: 'Set the token budget for extended thinking mode. Higher = deeper reasoning.', required: false, example: 'export MAX_THINKING_TOKENS=10000', category: 'Model' },
  { name: 'CLAUDE_CODE_USE_BEDROCK', description: 'Use AWS Bedrock as the model provider instead of Anthropic directly. Requires AWS credentials configured.', required: false, example: 'export CLAUDE_CODE_USE_BEDROCK=1', category: 'Provider' },
  { name: 'CLAUDE_CODE_USE_VERTEX', description: 'Use Google Cloud Vertex AI as the model provider. Requires gcloud auth configured.', required: false, example: 'export CLAUDE_CODE_USE_VERTEX=1', category: 'Provider' },
  { name: 'HTTP_PROXY / HTTPS_PROXY', description: 'Route Claude Code API calls through a proxy server. Useful in enterprise environments.', required: false, example: 'export HTTPS_PROXY=http://proxy.company.com:8080', category: 'Network' },
  { name: 'DISABLE_AUTOUPDATER', description: 'Prevent Claude Code from automatically updating itself. Set to 1 to disable auto-updates.', required: false, example: 'export DISABLE_AUTOUPDATER=1', category: 'Behavior' },
  { name: 'CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC', description: 'Disable telemetry, crash reporting, and other non-essential network calls.', required: false, example: 'export CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1', category: 'Behavior' },
  { name: 'CLAUDE_CODE_API_KEY_HELPER', description: 'Path to a script that outputs an API key. Use for dynamic key rotation or vault integration.', required: false, example: 'export CLAUDE_CODE_API_KEY_HELPER=/usr/local/bin/get-api-key', category: 'Auth' },
]

// ===== CLAUDEIGNORE =====
export const claudeIgnoreInfo = {
  description: 'A .claudeignore file tells Claude to skip certain files and folders when reading the codebase. Uses the same syntax as .gitignore. Keeps Claude\'s context focused on relevant code.',
  syntax: 'Same as .gitignore — one pattern per line, # for comments, ! to negate a pattern',
  location: 'Place .claudeignore in your project root directory',
  commonPatterns: [
    'node_modules/ — skip dependencies',
    'dist/ or build/ — skip compiled output',
    '*.env and *.env.* — exclude secrets',
    '.git/ — skip git internals',
    '*.min.js — skip minified bundles',
    'coverage/ — skip test coverage reports',
    '*.lock files (package-lock.json, yarn.lock) — skip large lock files',
    '__pycache__/ and *.pyc — skip Python cache',
    '.DS_Store — skip macOS metadata files',
  ],
  exampleFile: `# .claudeignore

# Dependencies
node_modules/
vendor/

# Build output
dist/
build/
.next/
.nuxt/

# Secrets & environment
.env
.env.*
*.pem
*.key

# Generated files
coverage/
*.min.js
*.min.css

# OS files
.DS_Store
Thumbs.db

# Large lock files
package-lock.json
yarn.lock
pnpm-lock.yaml`,
  benefits: [
    'Reduces context window usage — less irrelevant content',
    'Prevents accidental exposure of secrets to Claude',
    'Speeds up file searches (Glob, Grep) by excluding large directories',
    'Keeps Claude focused on source code, not generated artifacts',
  ],
}

// ===== WHAT'S NEW — Latest Updates =====
export const whatsNew = [
  {
    date: 'April 2026',
    category: 'cli',
    title: 'Claude Code v2.1.101 — 30+ Releases in 5 Weeks',
    highlights: [
      'NO_FLICKER rendering engine for smoother UI',
      '60% speed boost for the Write tool',
      'Recap feature provides context when returning to a session',
      '/autocompact, /context, /exit, /reload-plugins now work from Remote Control clients',
      'Option to show Claude\'s last response as commented context in Ctrl+G external editor',
    ],
  },
  {
    date: 'April 2026',
    category: 'feature',
    title: 'Computer Use in Claude Code',
    highlights: [
      'Available for Pro and Max users',
      'Claude can open files, run dev tools, point, click, and navigate the screen',
      'Works in both Claude Code CLI and Cowork desktop app',
    ],
  },
  {
    date: '2026',
    category: 'feature',
    title: 'Obsidian + Claude Code Integration',
    highlights: [
      'Claude Code Sidebar Plugin — embed Claude directly in your Obsidian sidebar',
      'Claude can read, edit, search, and create files within your vault',
      'Use your Obsidian vault as a "Second Brain" persistent memory for Claude',
      'Run Claude Code inside any vault — no external API needed, fully local file access',
      'Domain-specific workflows: notes, research, knowledge management',
    ],
  },
  {
    date: 'March 2026',
    category: 'model',
    title: 'Claude Opus 4.7 — Generally Available',
    highlights: [
      'Improved software engineering and complex, long-running coding tasks',
      'Better vision — higher resolution image understanding',
      'Available via API and Claude Code',
    ],
  },
  {
    date: 'February 2026',
    category: 'model',
    title: 'Claude Opus 4.6 — 1M Context Window',
    highlights: [
      '1 million token context window for Max, Team, and Enterprise',
      'Stronger coding, planning, and debugging capabilities',
      'Improved financial analysis',
      '14.5-hour task completion time horizon',
      'Default output tokens increased to 64K (max 128K)',
    ],
  },
  {
    date: 'February 2026',
    category: 'model',
    title: 'Claude Sonnet 4.6',
    highlights: [
      'Near-Opus-level coding and document comprehension',
      'Dramatically improved computer use capabilities',
      'Great balance of speed and capability',
    ],
  },
  {
    date: 'February 2026',
    category: 'product',
    title: 'Claude Cowork — Desktop AI Assistant',
    highlights: [
      'Creates and edits files directly on your machine',
      'Domain-specific plugins: legal, finance, HR, engineering, operations',
      'Research preview for Pro, Max, Team, and Enterprise',
    ],
  },
  {
    date: 'February 2026',
    category: 'product',
    title: 'Claude Design — Visual Design Tool',
    highlights: [
      'New Anthropic Labs product in research preview',
      'Sharing, export, and Claude Code handoff support',
      'Available for Pro, Max, Team, and Enterprise',
    ],
  },
  {
    date: 'January 2026',
    category: 'product',
    title: 'Claude Managed Agents',
    highlights: [
      'Fully managed agent harness — public beta',
      'Secure sandboxing with built-in tools',
      'Run Claude as an autonomous agent at scale',
    ],
  },
  {
    date: '2026',
    category: 'cli',
    title: 'Prompt Caching Controls',
    highlights: [
      'ENABLE_PROMPT_CACHING_1H env var for 1-hour prompt cache TTL',
      'FORCE_PROMPT_CACHING_5M to force 5-minute TTL',
      'Reduces API costs for repeated context',
    ],
  },
  {
    date: '2026',
    category: 'product',
    title: 'ant CLI — API Command-Line Client',
    highlights: [
      'Direct command-line access to the Claude API',
      'Native integration with Claude Code',
      'Faster interaction for API power users',
    ],
  },
  {
    date: '2026',
    category: 'model',
    title: 'Claude Mythos Preview',
    highlights: [
      'New general-purpose language model',
      'Exceptionally strong at computer security tasks',
      'Available via red.anthropic.com',
    ],
  },
]
