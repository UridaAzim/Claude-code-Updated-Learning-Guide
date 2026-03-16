# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
A React + Vite single-page website serving as an interactive guide to Claude Code. Documents all tools, commands, skills, agents, memory system, MCP servers, hooks, CLI flags, IDE integrations, configuration, permissions, keyboard shortcuts, and pro tips.

## Build & Run
- `npm install` — install dependencies
- `npm run dev` — start dev server (http://localhost:5173)
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

## Tech Stack
- **React 19** with Vite 8, no external UI libraries (custom CSS only)
- Single-page app with no routing

## Architecture

**Data → Components → App pattern:** All content data lives in `src/data.js` as exported arrays/objects. Section components in `src/components/` import and render this data. `src/App.jsx` composes all sections together.

- `src/data.js` — Single source of truth for all content (tools, commands, skills, agents, memory, config, etc.)
- `src/components/` — One file per section (ToolsSection, CommandsSection, etc.) plus shared UI (ExpandableCard, SearchBar, SearchResults, Navbar, Hero, Footer, BackToTop). Barrel-exported via `index.js`.
- `src/components/searchUtils.js` — Search logic: `getSearchableItems()` aggregates all data into a searchable index
- `src/hooks/` — Custom hooks (useTheme, useScrollReveal, useBackToTop). Barrel-exported via `index.js`.
- `src/App.css` — All component styles
- `src/index.css` — Global styles, CSS variables, theme definitions, animations

**Theming:** Dark theme is default. Light theme via `[data-theme="light"]` attribute. Theme persisted in localStorage via `useTheme` hook. CSS custom properties drive all colors.

**Responsive:** Mobile-first with breakpoint at 900px. Mobile hamburger menu in Navbar.

## Adding New Content
1. Add data to the relevant array/object in `src/data.js`
2. If it's a new section, create a component in `src/components/`, export it from `src/components/index.js`, and add it to `src/App.jsx`
3. Add the search entry in `getSearchableItems()` in `src/components/searchUtils.js`
4. Add navigation link in the `Navbar` component's `links` array
