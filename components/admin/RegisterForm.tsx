"use client";

import { auth } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterForm() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleRegister(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            router.push("/admin");
        } catch {
            setError("Could not create account.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#f7faf5] px-4">
            <form
                onSubmit={handleRegister}
                className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl"
            >
                <h1 className="text-3xl font-bold text-[#10291d]">
                    Register Admin
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Create an account to access CMS.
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
                        placeholder="Password min 6 chars"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10291d]"
                        required
                    />

                    {error && (
                        <p className="text-sm text-red-600">{error}</p>
                    )}

                    <button
                        disabled={loading}
                        className="rounded-2xl bg-[#10291d] px-5 py-3 font-semibold text-white disabled:opacity-60"
                    >
                        {loading ? "Creating..." : "Register"}
                    </button>
                </div>

                <p className="mt-5 text-sm text-gray-600">
                    Already have account?{" "}
                    <Link
                        href="/admin/login"
                        className="font-semibold text-[#10291d] underline"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </main>
    );
}