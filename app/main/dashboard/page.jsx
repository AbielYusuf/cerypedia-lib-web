"use client";
import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ProfileContent from "@/components/ProfileContent";

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("profile");

  return (
    <div className="flex h-screen bg-[#EAF1FF]">
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      {/* === Dynamic Content === */}
      <div className="flex-1 overflow-auto">
        {activeMenu === "profile" && <ProfileContent />}

        {/* Nanti kamu tinggal tambah disini */}
        {/* {activeMenu === "favorite" && <FavoriteBooks />} */}
        {/* {activeMenu === "borrowed" && <BorrowedBooks />} */}
        {/* {activeMenu === "settings" && <SettingsContent />} */}

      </div>
    </div>
  );
}
