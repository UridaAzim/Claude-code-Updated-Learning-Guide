import {
  tools, slashCommands, skills, agentTypes, memoryTypes,
  cliFlags, keyboardShortcuts, tips, models,
  taskManagementInfo, planModeInfo, worktreesInfo, workflows, envVars,
  whatsNew,
} from '../data'

export const allSearchItems = getSearchableItems()

export function getSearchableItems() {
  const items = []

  tools.forEach(t => items.push({
    section: 'Tools', name: t.name, text: `${t.name} ${t.description} ${t.details?.join(' ') || ''}`,
    display: { title: t.name, desc: t.description, icon: t.icon },
  }))

  slashCommands.forEach(c => items.push({
    section: 'Commands', name: c.command, text: `${c.command} ${c.description} ${c.category}`,
    display: { title: c.command, desc: c.description },
  }))

  skills.forEach(s => items.push({
    section: 'Skills', name: s.name, text: `${s.name} ${s.description} ${s.details}`,
    display: { title: s.name, desc: s.description },
  }))

  agentTypes.forEach(a => items.push({
    section: 'Agents', name: a.name, text: `${a.name} ${a.description} ${a.details?.join(' ') || ''}`,
    display: { title: a.name, desc: a.description },
  }))

  models.forEach(m => items.push({
    section: 'Models', name: m.name, text: `${m.name} ${m.id} ${m.description} ${m.best}`,
    display: { title: m.name, desc: m.description },
  }))

  memoryTypes.forEach(m => items.push({
    section: 'Memory', name: m.name, text: `${m.name} ${m.description} ${m.example}`,
    display: { title: `Memory: ${m.name}`, desc: m.description },
  }))

  cliFlags.forEach(f => items.push({
    section: 'CLI', name: f.flag, text: `${f.flag} ${f.description} ${f.category}`,
    display: { title: f.flag, desc: f.description },
  }))

  keyboardShortcuts.forEach(s => items.push({
    section: 'Shortcuts', name: s.shortcut, text: `${s.shortcut} ${s.action} ${s.category}`,
    display: { title: s.shortcut, desc: s.action },
  }))

  tips.forEach(t => items.push({
    section: 'Tips', name: t.title, text: `${t.title} ${t.tip}`,
    display: { title: t.title, desc: t.tip },
  }))

  taskManagementInfo.tools.forEach(t => items.push({
    section: 'Tasks', name: t.name, text: `${t.name} ${t.description} task tracking`,
    display: { title: t.name, desc: t.description },
  }))

  planModeInfo.phases.forEach(p => items.push({
    section: 'Plan Mode', name: p.phase, text: `${p.phase} ${p.description} plan mode planning`,
    display: { title: p.phase, desc: p.description },
  }))

  planModeInfo.tools.forEach(t => items.push({
    section: 'Plan Mode', name: t.name, text: `${t.name} ${t.description} plan mode`,
    display: { title: t.name, desc: t.description },
  }))

  worktreesInfo.tools.forEach(t => items.push({
    section: 'Worktrees', name: t.name, text: `${t.name} ${t.description} git worktree isolation`,
    display: { title: t.name, desc: t.description },
  }))

  workflows.forEach(w => items.push({
    section: 'Workflows', name: w.name, text: `${w.name} ${w.description} ${w.steps.map(s => s.step).join(' ')}`,
    display: { title: w.name, desc: w.description, icon: w.icon },
  }))

  envVars.forEach(v => items.push({
    section: 'Environment', name: v.name, text: `${v.name} ${v.description} ${v.category} environment variable`,
    display: { title: v.name, desc: v.description },
  }))

  whatsNew.forEach(w => items.push({
    section: "What's New", name: w.title, text: `${w.title} ${w.category} ${w.date} ${w.highlights.join(' ')}`,
    display: { title: w.title, desc: `${w.date} — ${w.highlights[0]}` },
  }))

  return items
}
