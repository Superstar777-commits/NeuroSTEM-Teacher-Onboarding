import Link from "next/link"
export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-8 w-80 space-y-4">

        <h2 className="text-xl font-bold text-center">
          NeuroSTEM Teacher Portal
        </h2>

        <input
          placeholder="Email"
          className="w-full border p-2 rounded"
        />

        <input
          placeholder="Password"
          type="password"
          className="w-full border p-2 rounded"
        />

<Link href="/onboarding">
  <button className="w-full bg-blue-600 text-white p-2 rounded">
    Login
  </button>
</Link>


      </div>

    </div>
  )
}
