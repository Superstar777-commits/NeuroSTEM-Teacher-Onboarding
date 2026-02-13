"use client"

import { useEffect, useState } from "react"

type Class = {
  name: string
  code: string
}

export default function ClassesPage() {

  const [classes, setClasses] = useState<Class[]>([])
  const [name, setName] = useState("")

  // Load saved classes
  useEffect(() => {
    const stored = localStorage.getItem("neurostem_classes")
    if (stored) setClasses(JSON.parse(stored))
  }, [])

  // Save classes
  useEffect(() => {
    localStorage.setItem("neurostem_classes", JSON.stringify(classes))
  }, [classes])

  function generateCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase()
  }

  function createClass() {
    if (!name.trim()) return

    const newClass = {
      name,
      code: generateCode()
    }

    setClasses([...classes, newClass])
    setName("")
  }

  return (
    <div className="space-y-8">

      <h1 className="text-2xl font-bold">My Classes</h1>

      {/* Create Class */}
      <div className="bg-white p-6 rounded-xl shadow space-y-4">

        <h2 className="font-semibold">Create New Class</h2>

        <input
          placeholder="Class name (e.g. Grade 11 Physics)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <button
          onClick={createClass}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Generate Join Code
        </button>

      </div>

      {/* Class List */}
      <div className="bg-white p-6 rounded-xl shadow space-y-4">

        <h2 className="font-semibold">Your Classes</h2>

        {classes.length === 0 && (
          <p className="text-gray-500">No classes created yet</p>
        )}

        {classes.map((cls, index) => (
          <div
            key={index}
            className="flex justify-between items-center border p-4 rounded"
          >
            <div>
              <p className="font-medium">{cls.name}</p>
              <p className="text-sm text-gray-500">
                Join Code: <span className="font-bold">{cls.code}</span>
              </p>
            </div>

            <button className="bg-gray-200 px-3 py-1 rounded">
              Copy
            </button>
          </div>
        ))}

      </div>

    </div>
  )
}