import {
    ArrowRight,
    Compass,
    ShieldCheck,
    Sparkles,
    Globe2,
    Plane,
    Loader,
} from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import axios from "axios"
import { useState } from "react"
import { signInWithPopup } from "firebase/auth"
import { auth, provider } from "@/lib/firebase"
import api from "@/lib/axios"
import { useDispatch } from "react-redux"
import type { AppDispatch } from "@/redux/store.ts"
import { setUser } from "@/redux/authSlice.ts"

const Login = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>()

    const handleGoogleLogin = async () => {
        try {
            setLoading(true);
            setError("");
            const result = await signInWithPopup(auth, provider);
            const firebaseToken = await result.user.getIdToken();
            const { data } = await api.post("/api/v1/auth/google", { firebaseToken });
            dispatch(setUser(data.user));
            navigate("/", { replace: true });
        } catch (err) {
            const message = axios.isAxiosError<{ message?: string }>(err)
                ? err.response?.data?.message ?? err.message
                : err instanceof Error
                    ? err.message
                    : "Failed to sign in with Google.";
            setError(message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f7ff] px-4 py-10 text-slate-900">

            {/* Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-300/30 blur-[120px]" />
                <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-indigo-300/30 blur-[120px]" />
                <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-200/30 blur-[120px]" />
                <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:26px_26px] opacity-20" />
            </div>

            <div className="relative z-10 w-full max-w-[500px] animate-in fade-in slide-in-from-bottom-5 duration-700">

                {/* Login card */}
                <Card className="relative  overflow-hidden rounded-[30px] border border-white/90 bg-white/75 p-6 shadow-[0_30px_100px_-30px_rgba(30,64,175,0.25)] backdrop-blur-2xl sm:p-9">

                    {/* Top gradient line */}
                    <div className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

                    <CardHeader className="flex flex-col items-center space-y-5 p-0 text-center">

                        {/* Logo */}
                        <div className="relative">
                            <div className="absolute -inset-4 rounded-[28px] bg-blue-500/20 blur-xl" />
                            <div className="relative flex size-[68px] items-center justify-center rounded-[22px] bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-600/25">
                                <Compass className="size-9 stroke-[1.7]" />
                            </div>
                            <div className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full border-2 border-white bg-indigo-500 text-white shadow-md">
                                <Sparkles className="size-3.5" />
                            </div>
                        </div>

                        {/* Free coins badge */}
                        <Badge className="gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-none hover:bg-blue-50">
                            <Sparkles className="size-3.5" />
                            Get 150 free Trip Coins
                        </Badge>

                        {/* Heading */}
                        <div className="space-y-2">
                            <CardTitle className="text-[30px] font-bold tracking-tight text-slate-900 sm:text-[34px]">
                                Your next adventure
                                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                    starts here.
                                </span>
                            </CardTitle>

                            <CardDescription className="mx-auto max-w-[310px] text-sm leading-6 text-slate-500">
                                Sign in to discover destinations, create amazing itineraries,
                                and make every journey unforgettable.
                            </CardDescription>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-6 p-0 pt-8">

                        {/* Google login */}



                        <Button
                            type="button"
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            variant="outline"
                            className="group relative h-[54px] w-full cursor-pointer justify-center rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/30 hover:shadow-lg hover:shadow-blue-500/10 active:translate-y-0"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2.5 text-slate-600">
                                    <Loader className="size-5 w-5 h-5 shrink-0 animate-spin" />
                                    Signing in...
                                </span>
                            ) : (
                                <span className="flex w-full items-center justify-between gap-3">
                                    <span className="size-4 shrink-0" aria-hidden="true" />
                                    <span className="flex items-center justify-center gap-2.5">
                                        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
                                            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                                            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                                            <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                                            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                                        </svg>
                                        <span>Continue with Google</span>
                                    </span>
                                    <ArrowRight className="size-4 shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-600" />
                                </span>
                            )}
                        </Button>

                        {error && (
                            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-600">
                                {error}
                            </p>
                        )}





                        {/* Security information */}
                        <div className="flex items-center justify-center gap-2.5 rounded-xl border border-emerald-100/70 bg-emerald-50/50 px-3 py-3">
                            <ShieldCheck className="size-[18px] shrink-0 text-emerald-600" />
                            <span className="text-xs font-medium text-slate-600">
                                Secure and seamless authentication
                            </span>
                        </div>
                    </CardContent>

                    <CardFooter className="mt-6 flex flex-col gap-3 border-t rounded-md border-slate-100 px-0 pb-0 pt-5 text-center">
                        <p className="text-[11px] leading-5 text-slate-400">
                            By continuing, you agree to our{" "}
                            <Link to="/login" className="font-semibold text-slate-600 hover:text-blue-600">
                                Terms of Service
                            </Link>{" "}
                            and{" "}
                            <Link to="/login" className="font-semibold text-slate-600 hover:text-blue-600">
                                Privacy Policy
                            </Link>.
                        </p>

                        <div className="flex items-center gap-2 mb-2 text-[10px] font-medium tracking-wide text-slate-400">
                            <Globe2 className="size-3.5" />
                            MADE FOR EVERY JOURNEY
                            <Plane className="size-3.5" />
                        </div>
                    </CardFooter>
                </Card>

            </div>
        </main>
    )
}

export default Login