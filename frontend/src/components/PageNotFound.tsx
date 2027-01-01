import { ArrowLeft, Compass, Home } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

const PageNotFound = () => {
  const navigate = useNavigate()

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f7ff] px-4 py-10 text-slate-900">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-36 -top-36 h-[420px] w-[420px] rounded-full bg-blue-300/25 blur-[120px]" />
        <div className="absolute -bottom-36 -right-36 h-[420px] w-[420px] rounded-full bg-indigo-300/25 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/90 bg-white/75 p-8 text-center shadow-[0_24px_70px_-20px_rgba(30,64,175,0.2)] ring-1 ring-slate-900/5 backdrop-blur-2xl sm:p-10">
        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20">
          <Compass className="size-7" />
        </div>

        <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
          404 Error
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Page not found
        </h1>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
          Looks like this route isn&apos;t on the map. Let&apos;s get you back on track.
        </p>

        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="h-10 cursor-pointer gap-2 rounded-xl border-slate-200 bg-white px-4 text-slate-700"
          >
            <ArrowLeft className="size-4" />
            Go back
          </Button>

          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-95"
          >
            <Home className="size-4" />
            Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}

export default PageNotFound
