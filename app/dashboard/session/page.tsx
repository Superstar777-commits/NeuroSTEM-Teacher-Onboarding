"use client"

import { useEffect, useState } from "react"

type Class = {
  name: string
  code: string
}

export default function SessionPage() {

  const [classes, setClasses] = useState<Class[]>([])
  const [selected, setSelected] = useState("")
  const [activeSession, setActiveSession] = useState<Class | null>(null)

  // Load classes
  useEffect(() => {
    const stored = localStorage.getItem("neurostem_classes")
    if (stored) setClasses(JSON.parse(stored))

    const active = localStorage.getItem("neurostem_active_session")
    if (active) setActiveSession(JSON.parse(active))
  }, [])

  function startSession() {
    const cls = classes.find(c => c.code === selected)
    if (!cls) return

    localStorage.setItem("neurostem_active_session", JSON.stringify(cls))
    setActiveSession(cls)
  }

  function endSession() {
    localStorage.removeItem("neurostem_active_session")
    setActiveSession(null)
  }

  return (
    <div className="space-y-8">

      <h1 className="text-2xl font-bold">Live AR Session</h1>

      {/* No Active Session */}
      {!activeSession && (
        <div className="bg-white p-6 rounded-xl shadow space-y-4">

          <h2 className="font-semibold">Start a Session</h2>

          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">Select a class</option>
            {classes.map(cls => (
              <option key={cls.code} value={cls.code}>
                {cls.name} ({cls.code})
              </option>
            ))}
          </select>

          <button
            onClick={startSession}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Start Session
          </button>

        </div>
      )}

      {/* Active Session */}
      {activeSession && (
        <div className="space-y-6">

          <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
            <h2 className="font-semibold">
              Active Session: {activeSession.name}
            </h2>
            <p>Join Code: <strong>{activeSession.code}</strong></p>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard title="Connected Learners" value="0" />
            <StatCard title="Active Devices" value="0" />
            <StatCard title="Completed Activities" value="0" />
            <StatCard title="Help Requests" value="0" />
          </div>

          <button
            onClick={endSession}
            className="bg-red-600 text-white px-6 py-2 rounded"
          >
            End Session
          </button>

        </div>
      )}

    </div>
  )
}

function StatCard({ title, value }: { title:string; value:string }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}