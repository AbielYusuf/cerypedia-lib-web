"use client";

import { Search, User } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  
  const goToLogin = () => { 
    router.push("/api/auth/signin");
  };

  return (
    <nav className="w-full flex items-center justify-between px-10 py-6 shadow-sm bg-white/60 backdrop-blur-md fixed top-0 left-0 z-50">
      
      <img 
        src="/cerypedia-logo.png" 
        alt="logo" 
        className="w-16 md:w-30 object-contain" 
      />

      <ul className="hidden md:flex space-x-10 text-lg font-medium text-gray-700">
        <li className="hover:text-blue-900 cursor-pointer transition">Home</li>
        <li className="hover:text-blue-900 cursor-pointer transition">Catalog</li>
        <li className="hover:text-blue-900 cursor-pointer transition">About</li>
        <li className="hover:text-blue-900 cursor-pointer transition">Contact</li>
      </ul>

      <div className="flex space-x-6 text-gray-700 text-xl">
        <Search className="w-6 h-6 cursor-pointer" />
        <User 
        className="w-6 h-6 cursor-pointer" 
        onClick={goToLogin}/>
      </div>
    </nav>
  );
}
