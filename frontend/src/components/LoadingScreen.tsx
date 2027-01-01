import { Compass, Plane, Sparkles } from "lucide-react"

interface LoadingScreenProps {
  title?: string
  subtitle?: string
}

const LoadingScreen = ({
  title = "Preparing your journey",
  subtitle = "Syncing your trips and checking your session...",
}: LoadingScreenProps) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f7ff] px-4 py-10 text-slate-900"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-36 -top-36 h-[460px] w-[460px] rounded-full bg-blue-300/30 blur-[120px]" />
        <div className="absolute -bottom-36 -right-36 h-[460px] w-[460px] rounded-full bg-indigo-300/30 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-200/35 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:26px_26px] opacity-20" />
      </div>

      {/* Frosted glass card */}
      <div className="relative z-10 w-full max-w-sm animate-in fade-in-0 zoom-in-95 duration-500">
        <div className="relative overflow-hidden rounded-[28px] border border-white/90 bg-white/75 px-8 py-10 text-center shadow-[0_30px_100px_-30px_rgba(30,64,175,0.25)] ring-1 ring-slate-900/5 backdrop-blur-2xl">
          {/* Top gradient hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"
          />

          {/* Orbiting compass emblem */}
          <div className="relative mx-auto mb-6 flex size-24 items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-blue-500/15 blur-xl animate-pulse"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-blue-200/70 border-t-blue-600 border-r-indigo-500 animate-spin"
              style={{ animationDuration: "1.6s" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full border border-dashed border-indigo-200/80 animate-spin"
              style={{ animationDuration: "8s", animationDirection: "reverse" }}
            />

            <div className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-600/25">
              <Compass className="size-7 stroke-[1.75]" />
            </div>

            <div
              aria-hidden="true"
              className="absolute -right-0.5 top-1 flex size-6 items-center justify-center rounded-full border-2 border-white bg-indigo-500 text-white shadow-sm"
            >
              <Plane className="size-3" />
            </div>
          </div>

          {/* Copy */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50/90 px-3 py-1 text-[11px] font-semibold text-blue-700">
              <Sparkles className="size-3" />
              Loading workspace
            </div>

            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {title}
            </h2>
            <p className="mx-auto max-w-[260px] text-xs leading-relaxed text-slate-500">
              {subtitle}
            </p>
          </div>

          {/* Shimmer progress bar */}
          <div className="mt-7 space-y-2.5">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
              <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 animate-pulse" />
            </div>

            <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-blue-600 animate-bounce [animation-delay:-0.3s]" />
              <span className="size-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.15s]" />
              <span className="size-1.5 rounded-full bg-indigo-500 animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
