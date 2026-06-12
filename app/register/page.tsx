"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "/api/customer/register",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            firstName: name,
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      console.log(
        "REGISTER RESPONSE:",
        data
      );

      if (data.success) {
        alert(
          "✅ Account Created Successfully"
        );

        router.push("/login");
      } else {
        alert(
          JSON.stringify(
            data,
            null,
            2
          )
        );
      }
    } catch (error) {
      console.error(error);

      alert("Registration Failed");
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.25),transparent_40%),#020617] flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Create Account
        </h1>

        <form
          onSubmit={handleRegister}
          className="space-y-5"
        >

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            required
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 py-4 rounded-2xl text-white font-bold text-lg hover:scale-105 transition-all"
          >
            Register
          </button>

        </form>

        <div className="text-center mt-6">

          <p className="text-gray-400">
            Already have an account?
          </p>

          <a
            href="/login"
            className="text-purple-400 font-semibold hover:text-purple-300"
          >
            Login Here
          </a>

        </div>

      </div>

    </main>
  );
}