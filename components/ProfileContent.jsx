"use client";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";


export default function ProfileContent() {
  const { data: session, status } = useSession();
  const [profilePic, setProfilePic] = useState("");
  
  const user = session?.user;
  const userId = user?.id;

  const fetchUserPfp = async () => {
    if (!userId) return;
    const res = await fetch(
      `http://localhost:5000/users/user/${userId}?t=${Date.now()}`
    );

    const data = await res.json();
    if (data.pfp) setProfilePic(data.pfp + "?v=" + Date.now());
  };

  const handleUploadPfp = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", userId);

    const res = await fetch("http://localhost:5000/profile/upload-pfp", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (data.success) {
      fetchUserPfp(); // langsung refresh UI
    } else {
      alert("Upload gagal");
    }
  };

  useEffect(() => {
    fetchUserPfp();
  }, [userId]);

  return (

    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto p-8">

        {status === "loading" ? (
          <p>Loading...</p>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
            <div className="flex items-center gap-4">

              <img
                src={profilePic ? profilePic : "http://localhost:5000/uploads/profile/default-pfp.jpeg"}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border"
              />

              <div>
                <h2 className="text-xl font-semibold">{user?.name}</h2>
                <p className="text-gray-500">{user?.email}</p>
              </div>

              <div className="ml-auto">
                <button
                  onClick={() => signOut({ callbackUrl: '/login-page' })}
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                >
                  Logout
                </button>
              </div>

            </div>

            <div className="mt-4">
              <label className="block font-medium mb-1">Upload Foto Profil</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadPfp}
                className="border p-2 rounded-lg"
              />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
