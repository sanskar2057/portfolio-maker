"use client";

import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push("/admin");
        } catch {
            setError("Invalid email or password.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#f7faf5] px-4">
            <form
                onSubmit={handleLogin}
                className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl"
            >
                <h1 className="text-3xl font-bold text-[#10291d]">Admin Login</h1>
                <p className="mt-2 text-sm text-gray-500">
                    Login to manage portfolio content.
                </p>

                <div className="mt-6 grid gap-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10291d]"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10291d]"
                        required
                    />

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <button
                        disabled={loading}
                        className="rounded-2xl bg-[#10291d] px-5 py-3 font-semibold text-white disabled:opacity-60"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </div>

                {/* <p className="mt-5 text-sm text-gray-600">
                    No account?{" "}
                    <Link href="/admin/register" className="font-semibold text-[#10291d] underline">
                        Register
                    </Link>
                </p> */}
            </form>
        </main>
    );
}