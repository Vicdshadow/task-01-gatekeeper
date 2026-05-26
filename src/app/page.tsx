import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-zinc-50 to-zinc-100 p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
            The Gatekeeper
          </h1>
          <p className="text-lg text-zinc-600">
            The door that decides who gets in.
          </p>
        </div>
        <div className="flex flex-col gap-4 pt-4">
          <Link
            href="/signup"
            className="rounded-lg bg-zinc-900 px-6 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Sign Up
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-zinc-300 bg-white px-6 py-3 text-center text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
          >
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}
