import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import HomePage from './pages/Homepage'
import DashboardPage from './pages/DashboardPage'
import SkillLibraryPage from './pages/SkillLibraryPage'
import SkillDetailPage from './pages/SkillDetailPage'
import ProjectDocsPage from './pages/ProjectDocsPage'
import RulesPage from './pages/RulesPage'
import RuleDetailPage from './pages/RuleDetailPage'
import PromptLibraryPage from './pages/PromptLibraryPage'
import PromptDetailPage from './pages/PromptDetailPage'
import ToolsPage from './pages/ToolsPage'
import KnownIssuesPage from './pages/KnownIssuesPage'
import KnownIssueDetailPage from './pages/KnownIssueDetailPage'
import SettingsPage from './pages/SettingsPage'
import HelpPage from './pages/HelpPage'
import PluginPage from './pages/PluginPage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public landing */}
        <Route path="/" element={<HomePage />} />

        {/* App with sidebar layout */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/plugin" element={<PluginPage />} />
          <Route path="/library" element={<SkillLibraryPage />} />
          <Route path="/library/:id" element={<SkillDetailPage />} />
          <Route path="/docs" element={<ProjectDocsPage />} />
          <Route path="/rules" element={<RulesPage />} />
          <Route path="/rules/:slug" element={<RuleDetailPage />} />
          <Route path="/prompts" element={<PromptLibraryPage />} />
          <Route path="/prompts/:slug" element={<PromptDetailPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/known-issues" element={<KnownIssuesPage />} />
          <Route path="/known-issues/:id" element={<KnownIssueDetailPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/help" element={<HelpPage />} />
        </Route>

        {/* 404 catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
