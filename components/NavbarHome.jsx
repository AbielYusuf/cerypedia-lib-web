"use client";
import { Search } from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function NavbarHome() {
  const router = useRouter();
  const { data: session } = useSession();
  const [profilePic, setProfilePic] = useState("");

  const userId = session?.user?.id;

  const fetchUserPfp = async () => {
    if (!userId) return;

    const res = await fetch(
      `http://localhost:5000/users/user/${userId}?t=${Date.now()} `
    );
    const data = await res.json();

    if (data.pfp) setProfilePic(data.pfp + "?v=" + Date.now());
  };

  useEffect(() => {
    fetchUserPfp();
  }, [userId]);

  const goToProfile = () => {
    router.push("/main/dashboard");
  };

  return (
    <nav className="w-full flex items-center justify-between px-10 py-6 shadow-sm bg-white/60 backdrop-blur-md fixed top-0 left-0 z-50">
      
      <img 
        src="/cerypedia-logo.png" 
        alt="logo" 
        className="w-16 md:w-30 object-contain cursor-pointer"
        onClick={() => router.push("/")}
      />

      <ul className="hidden md:flex space-x-10 text-lg font-medium text-gray-700">
        <li className="hover:text-blue-900 cursor-pointer transition">Home</li>
        <li className="hover:text-blue-900 cursor-pointer transition">Catalog</li>
        <li className="hover:text-blue-900 cursor-pointer transition">About</li>
        <li className="hover:text-blue-900 cursor-pointer transition">Contact</li>
      </ul>

      <div className="flex space-x-6 text-gray-700 text-xl">
        <Search className="w-6 h-6 cursor-pointer" />
        
        <img
          src={
            profilePic
              ? profilePic
              : "http://localhost:5000/uploads/profile/default-pfp.png"
          }
          alt="Profile"
          className="w-8 h-8 rounded-full cursor-pointer border"
          onClick={goToProfile}
        />
      </div>
    </nav>
  );
}
