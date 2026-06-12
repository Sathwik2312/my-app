"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const handleLogin = async (
  e: React.FormEvent
) => {
  e.preventDefault();

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch(
      "/api/customer/login",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await res.json();

    if (data.success) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: data.customer.id,
          email:
            data.customer.email,
          firstName:
            data.customer.firstName,
        })
      );

      alert(
        "✅ Login Successful"
      );

      router.push("/products");
    } else {
      alert(
        "❌ Invalid Email or Password"
      );
    }
  } catch (error) {
    console.error(error);

    alert("Login Failed");
  }
};

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.25),transparent_40%),#020617] flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

        <div className="text-center mb-8">

          <div className="text-6xl mb-4">
            📱
          </div>

          <h1 className="text-4xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-gray-400 mt-2">
            Login to your MobiStore account
          </p>

        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>
            <label className="block text-gray-300 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 py-4 rounded-2xl text-white font-bold text-lg hover:scale-105 transition-all"
          >
            Login
          </button>

        </form>

        <div className="text-center mt-6">

          <p className="text-gray-400">
            Don't have an account?
          </p>

          <a
            href="/register"
            className="text-purple-400 font-semibold hover:text-purple-300"
          >
            Create Account
          </a>

        </div>

      </div>

    </main>
  );
}