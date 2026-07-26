import { useState, type FC } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SideNavBar from './SideNavBar'
import TopNavBar from './TopNavBar'

const DashboardLayout: FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const routeKey = `${location.pathname}${location.search}`

  // Close the mobile drawer whenever the route changes — adjusted during
  // render rather than in an effect, so it doesn't trigger an extra pass.
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey)
  if (routeKey !== prevRouteKey) {
    setPrevRouteKey(routeKey)
    setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      <SideNavBar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:ml-64">
        <TopNavBar onMenuClick={() => setSidebarOpen((open) => !open)} />
        <main className="pt-20 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
