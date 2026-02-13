export default function Onboarding() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-8 w-[500px] space-y-6">

        <h1 className="text-2xl font-bold text-center">
          Classroom Setup
        </h1>

        <div className="space-y-4">

          <div>
            <label className="block text-sm mb-1">School Name</label>
            <input className="w-full border p-2 rounded" />
          </div>

          <div>
            <label className="block text-sm mb-1">Subject</label>
            <select className="w-full border p-2 rounded">
              <option>Physical Sciences</option>
              <option>Life Sciences</option>
              <option>Mathematics</option>
              <option>Natural Sciences</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Grades You Teach</label>
            <select className="w-full border p-2 rounded">
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Device Type</label>
            <select className="w-full border p-2 rounded">
              <option>Mobile Only</option>
              <option>Computer Lab</option>
              <option>Mixed Devices</option>
            </select>
          </div>

          <Link href="/dashboard">
  <button className="w-full bg-blue-600 text-white p-3 rounded">
    Complete Setup
  </button>
</Link>


        </div>
      </div>

    </div>
  )
}

import Link from "next/link"

