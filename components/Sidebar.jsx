"use client";
import React, { useState } from "react";
import {
  User,
  Heart,
  BookOpen,
  Settings,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  MoreVertical,
} from "lucide-react";

export default function Sidebar({ activeMenu, setActiveMenu }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const menuItems = [
    { id: "profile", icon: <User className="w-5 h-5" />, label: "Profile" },
    { id: "favorite", icon: <Heart className="w-5 h-5" />, label: "Favorite Books" },
    { id: "borrowed", icon: <BookOpen className="w-5 h-5" />, label: "Borrowed Books" },
  ];

  return (
    <div
      className={`bg-white shadow-xl transition-all duration-300 flex flex-col ${
        isSidebarOpen ? "w-80" : "w-20"
      }`}
      style={{ borderRight: "3px solid #A9C9FF" }}
    >
      {/* Header */}
      <div className="p-4 border-b flex items-center justify-between bg-[#EAF1FF]">
        <div className="flex items-center gap-3">
          {isSidebarOpen && (
            <span className="font-semibold text-gray-800">Cerypedia</span>
          )}
        </div>

        {isSidebarOpen && (
          <button onClick={() => setIsSidebarOpen(false)} className="text-gray-500 hover:text-gray-700">
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
      </div>

      {!isSidebarOpen && (
        <button onClick={() => setIsSidebarOpen(true)} className="p-4 text-gray-500 hover:text-gray-700">
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveMenu(item.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
              activeMenu === item.id ? "bg-[#A9C9FF]/40 text-[#1E3A8A]" : "text-gray-700 hover:bg-[#EAF1FF]"
            }`}
          >
            {item.icon}
            {isSidebarOpen && (
              <>
                <span className="flex-1">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </>
            )}
          </button>
        ))}

        <div>
          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="w-full flex items-center gap-3 p-3 text-gray-700 rounded-lg hover:bg-[#EAF1FF]"
          >
            <Settings className="w-5 h-5" />
            {isSidebarOpen && (
              <>
                <span className="flex-1">Settings</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isSettingsOpen ? "rotate-180" : ""
                  }`}
                />
              </>
            )}
          </button>
        </div>
      </nav>

      {/* User Box */}
      <div className="p-4 border-t bg-[#EAF1FF]">
        <div className="flex items-center gap-3">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alexandra"
            className="w-10 h-10 rounded-full"
          />
          {isSidebarOpen && (
            <>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Александра</p>
              </div>
              <MoreVertical className="text-gray-500" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
