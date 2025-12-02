"use client";
import React, { useState } from "react";
import { Upload, X, Save, ArrowLeft } from "lucide-react";

const AddBooks = () => {
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    id_kategori: "",
    description: "",
    stock: "",
    penerbit: "",
    tahun_terbit: "",
  });

  const [coverImage, setCoverImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const categories = [
    { id: 1, name: "Pendidikan" },
    { id: 2, name: "Seni & Budaya" },
    { id: 3, name: "Politik & Pemerintahan" },
    { id: 4, name: "Kesehatan" },
    { id: 5, name: "Fiksi" },
    { id: 6, name: "Non-Fiksi" },
    { id: 7, name: "Teknologi" },
    { id: 8, name: "Psikologi" },
  ];

  const handleInputChange = (e) => {
    setBookData({ ...bookData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setCoverImage(null);
    setPreviewImage(null);
  };

const [isLoading, setIsLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!coverImage) {
    alert("Silakan upload gambar cover dulu!");
    return;
  }

  const formData = new FormData();
  formData.append("title", bookData.title);
  formData.append("author", bookData.author);
  formData.append("id_kategori", Number(bookData.id_kategori));
  formData.append("description", bookData.description);
  formData.append("stock", Number(bookData.stock));
  formData.append("penerbit", bookData.penerbit);
  formData.append("tahun_terbit", bookData.tahun_terbit);
  formData.append("cover", coverImage);

  setIsLoading(true); // Tambahkan loading state
  
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60000);

  try {
    console.log("🚀 Mengirim request...");
    
    const res = await fetch("http://localhost:5000/books", {
      method: "POST",
      body: formData,
      signal: controller.signal
    });

    clearTimeout(timeout);
    
    console.log("✅ Response diterima, status:", res.status);
    console.log("📦 Headers:", res.headers);
    
    const contentType = res.headers.get("content-type");
    let data;
    
    if (contentType && contentType.includes("application/json")) {
      data = await res.json();
      console.log("📄 Data JSON:", data);
    } else {
      const text = await res.text();
      console.log("📄 Data Text:", text);
      data = { message: text };
    }

    if (res.ok) {
      alert(data.message || "Buku berhasil ditambahkan!");
      setBookData({
        title: "",
        author: "",
        id_kategori: "",
        description: "",
        stock: "",
        penerbit: "",
        tahun_terbit: "",
      });
      removeImage();
    } else {
      alert(data.message || "Gagal menambahkan buku!");
    }
  } catch (error) {
    clearTimeout(timeout);
    console.error("❌ Error:", error);
    
    if (error.name === "AbortError") {
      alert("Server tidak merespon 🙁 (Timeout)");
    } else {
      alert("Upload error: " + error.message);
    }
  } finally {
    setIsLoading(false);
  }
};

return (
  <div className="min-h-screen bg-gray-50">
    <div className="bg-white border-b px-6 py-4 flex items-center gap-4">
      <button onClick={() => window.history.back()}>
        <ArrowLeft className="w-6 h-6" />
      </button>
      <h1 className="text-2xl font-bold text-[#1e3a5f]">Tambah Buku</h1>
    </div>

    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      {/* Cover Upload Section */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="font-semibold mb-3">Cover Buku</h3>
        {previewImage ? (
          <div className="relative">
            <img src={previewImage} className="w-full h-full object-cover rounded-lg" />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 bg-red-500 p-2 rounded-full hover:bg-red-600 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        ) : (
          <label className="block border-2 border-dashed border-gray-300 hover:border-blue-400 p-8 text-center rounded-lg cursor-pointer transition-colors">
            <Upload className="w-10 h-50 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-500">Upload gambar cover</p>
            <input
              type="file"
              name="cover"
              className="hidden"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </label>
        )}
      </div>

      {/* Form Input Section */}
      <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2 space-y-5">
        {/* Informasi Utama */}
        <div className="border-b pb-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Informasi Utama</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Judul Buku <span className="text-red-500">*</span>
              </label>
              <input
                name="title"
                value={bookData.title}
                onChange={handleInputChange}
                required
                placeholder="Masukkan judul buku"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Penulis <span className="text-red-500">*</span>
              </label>
              <input
                name="author"
                value={bookData.author}
                onChange={handleInputChange}
                required
                placeholder="Masukkan nama penulis"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Kategori <span className="text-red-500">*</span>
              </label>
              <select
                name="id_kategori"
                value={bookData.id_kategori}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">Pilih kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Informasi Penerbitan */}
        <div className="border-b pb-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Informasi Penerbitan</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Penerbit
              </label>
              <input
                name="penerbit"
                value={bookData.penerbit}
                onChange={handleInputChange}
                placeholder="Nama penerbit"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Tahun Terbit
              </label>
              <input
                type="number"
                name="tahun_terbit"
                value={bookData.tahun_terbit}
                onChange={handleInputChange}
                placeholder="2024"
                min="1900"
                max={new Date().getFullYear()}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* Detail Lainnya */}
        <div className="pb-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Detail Lainnya</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Stok <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="stock"
                value={bookData.stock}
                onChange={handleInputChange}
                required
                min="0"
                placeholder="Jumlah stok tersedia"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Deskripsi
              </label>
              <textarea
                name="description"
                rows={4}
                value={bookData.description}
                onChange={handleInputChange}
                placeholder="Masukkan deskripsi atau sinopsis buku (opsional)"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                {bookData.description?.length || 0} karakter
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-3 bg-[#2b5f7f] hover:bg-[#1e3a5f] disabled:bg-gray-400 disabled:cursor-not-allowed text-white p-3.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
        >
          <Save className="w-5 h-5" />
          {isLoading ? "Menyimpan..." : "Simpan Buku"}
        </button>
      </div>
    </form>
  </div>
);
};

export default AddBooks;