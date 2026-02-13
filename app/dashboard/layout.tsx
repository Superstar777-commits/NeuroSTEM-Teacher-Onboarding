export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <aside className="w-60 bg-blue-900 text-white p-6">
        <h2 className="font-bold text-xl mb-6">NeuroSTEM</h2>

        <nav className="space-y-3">

<a href="/dashboard">Control Panel</a>
<a href="/dashboard/classes">My Classes</a>
<a href="/dashboard/session">Live Session</a>
<a href="/dashboard/analytics">Analytics</a>
<a href="/dashboard/settings">Settings</a>

</nav>
      </aside>

      {/* Page content */}
      <main className="flex-1 bg-gray-50 p-8">
        {children}
      </main>

    </div>
  )
}
