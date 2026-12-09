import Link from 'next/link'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#08080a] text-zinc-100 flex flex-col items-center justify-center px-6 text-center">
      <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
        Error 404
      </span>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
        Page not found
      </h1>
      <p className="text-zinc-400 text-sm sm:text-base max-w-md mb-8">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 hover:bg-zinc-200 transition-colors"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </main>
  )
}
