import Link from "next/link"

export default function DashboardHome() {
  return (
    <div className="space-y-8">

<h1 className="text-3xl font-bold">
  Classroom Control Panel
</h1>

      {/* Session Status */}
      <div className="bg-white p-6 rounded-xl shadow space-y-2">
        <h2 className="font-semibold">Session Status</h2>
        <p className="text-gray-600">No active session</p>

        <Link href="/dashboard/session">
          <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
            Start New AR Session
          </button>
        </Link>
      </div>

      {/* Readiness Checklist */}
      <div className="bg-white p-6 rounded-xl shadow space-y-3">
        <h2 className="font-semibold">Before You Start</h2>

        <StatusItem label="Teacher profile configured" done />
        <StatusItem label="Class created" />
        <StatusItem label="Learners connected to class" />
        <StatusItem label="AR devices detected" />

      </div>

    </div>
  )
}

function StatusItem({ label, done=false }: { label:string; done?:boolean }) {
  return (
    <div className={`flex justify-between p-3 rounded border ${
      done ? "bg-green-50 border-green-200" : "bg-gray-50"
    }`}>
      <span>{label}</span>
      <span>{done ? "Ready" : "Pending"}</span>
    </div>
  )
}