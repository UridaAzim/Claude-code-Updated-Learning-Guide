import { useState } from 'react'
import './App.css'
import { useScrollReveal, useTheme } from './hooks'
import {
  Navbar, Hero, GettingStarted, SearchBar, SearchResults,
  ToolsSection, CommandsSection, SkillsSection, AgentsSection,
  ModelsSection, MemorySection, ClaudeMdSection, McpSection,
  HooksSection, CliSection, IdeSection, ConfigSection,
  PermissionsSection, ShortcutsSection, TipsSection,
  BackToTop, Footer,
} from './components'

function App() {
  const { theme, toggle } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const containerRef = useScrollReveal()
  const isSearching = searchQuery.trim().length > 0

  return (
    <div ref={containerRef}>
      <Navbar theme={theme} toggleTheme={toggle} />
      <SearchBar query={searchQuery} setQuery={setSearchQuery} />

      {isSearching ? (
        <SearchResults query={searchQuery} />
      ) : (
        <>
          <Hero />
          <GettingStarted />
          <ToolsSection />
          <CommandsSection />
          <SkillsSection />
          <AgentsSection />
          <ModelsSection />
          <MemorySection />
          <ClaudeMdSection />
          <McpSection />
          <HooksSection />
          <CliSection />
          <IdeSection />
          <ConfigSection />
          <PermissionsSection />
          <ShortcutsSection />
          <TipsSection />
          <Footer />
        </>
      )}

      <BackToTop />
    </div>
  )
}

export default App
