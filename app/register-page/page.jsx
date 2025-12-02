"use client";

import Image from "next/image";
import { storeUser } from "../lib/actions";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="bg-[#A9C9FF] p-10 flex flex-col justify-center text-center relative">

        <img src="/cerypedia-logo.png" alt="logo" className="w-30 md:w-85 pl-25" />

          <Image
            src="/pict-relo-1.png"  
            alt="books"
            width={350}
            height={350}
            className="mx-auto mt-4"
          />

          <h2 className="text-xl font-semibold text-black mt-4">
            Lorem Ipsum is
          </h2>

          <p className="text-sm text-black mt-3 px-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard.
          </p>

          {/* Slider dots */}
          <div className="flex gap-2 justify-center mt-6">
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">
            Create an Account
          </h2>

          <form action={storeUser} className="flex flex-col gap-5">
            <div>
              <label className="text-sm text-gray-700">Username</label>
              <input
                name="username"
                type="text"
                className="w-full px-4 py-2 border-2 rounded-lg mt-1 focus:ring-2 focus:ring-blue-300 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Email</label>
              <input
                name="email"
                type="email"
                className="w-full px-4 py-2 border-2 rounded-lg mt-1 focus:ring-2 focus:ring-blue-300 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="w-full px-4 py-2 border-2 rounded-lg mt-1 focus:ring-2 focus:ring-blue-300 outline-none"
                />
                <button
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
                >
                {showPassword ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                </button>
              </div>
            </div>

            <button type="submit" className="bg-gray-800 text-white py-2 rounded-lg font-medium mt-2 hover:bg-gray-950">
              Sign Up
            </button>
          </form>

          <div className="flex items-center gap-4 my-5">
            <span className="flex-1 h-px bg-gray-300"></span>
            <span className="text-gray-500 text-sm">or</span>
            <span className="flex-1 h-px bg-gray-300"></span>
          </div>

          <p className="text-sm text-gray-700 text-center">
            Already have an account?{" "}
            <a href="/login-page" className="text-blue-700 underline">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
