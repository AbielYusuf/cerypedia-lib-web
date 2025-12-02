'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';

export default function EditBook() {
  const router = useRouter();
  const params = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [categories, setCategories] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [newImageFile, setNewImageFile] = useState(null);
  
  const [bookData, setBookData] = useState({
    title: '',
    author: '',
    id_kategori: '',
    stock: '',
    description: '',
    penerbit: '',
    tahun_terbit: ''
  });

  useEffect(() => {
    fetchCategories();
    fetchBookData();
  }, [params.id]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/categories');
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchBookData = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/books/${params.id}`);
      const data = await response.json();
      
      setBookData({
        title: data.title || '',
        author: data.author || '',
        id_kategori: data.id_kategori || '',
        stock: data.stock || '',
        description: data.description || '',
        penerbit: data.penerbit || '',
        tahun_terbit: data.tahun_terbit || ''
      });

      if (data.cover) {
        setPreviewImage(`http://localhost:5000${data.cover}`);
      }
    } catch (error) {
      console.error('Error fetching book:', error);
      alert('Gagal memuat data buku');
    } finally {
      setLoadingData(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setPreviewImage(null);
    setNewImageFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append('title', bookData.title);
    formData.append('author', bookData.author);
    formData.append('id_kategori', bookData.id_kategori);
    formData.append('stock', bookData.stock);
    formData.append('description', bookData.description);
    formData.append('penerbit', bookData.penerbit);
    formData.append('tahun_terbit', bookData.tahun_terbit);

    if (newImageFile) {
      formData.append('cover', newImageFile);
    }

    try {
      const response = await fetch(`http://localhost:5000/api/books/${params.id}`, {
        method: 'PUT',
        body: formData,
      });

      if (response.ok) {
        alert('Buku berhasil diperbarui!');
        router.push('/admin/books');
      } else {
        alert('Gagal memperbarui buku');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan saat memperbarui buku');
    } finally {
      setIsLoading(false);
    }
  };

  if (loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <button onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">Edit Buku</h1>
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
              <img src={previewImage} className="w-full h-60 object-cover rounded-lg" />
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
              <Upload className="w-10 h-10 mx-auto mb-2 text-gray-400" />
              <p className="text-sm text-gray-500">Upload gambar cover baru</p>
              <input
                type="file"
                name="cover"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
            </label>
          )}
          <p className="text-xs text-gray-500 mt-2">
            Biarkan kosong jika tidak ingin mengubah cover
          </p>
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

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-6 py-3.5 border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition-all"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-[#2b5f7f] hover:bg-[#1e3a5f] disabled:bg-gray-400 disabled:cursor-not-allowed text-white p-3.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
            >
              <Save className="w-5 h-5" />
              {isLoading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}