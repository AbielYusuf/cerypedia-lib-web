'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function BookDetailPage() {
  const router = useRouter();
  const params = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  // 👉 STATE BARU FOR DESKRIPSI
  const [showMore, setShowMore] = useState(false);
  const maxLength = 150;

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await fetch(`http://localhost:5000/books/${params.id}`);
        const data = await response.json();
        setBook(data);
      } catch (error) {
        console.error("Error fetching book:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchBook();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Buku tidak ditemukan</h2>
          <button 
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Kembali
          </button>
        </div>
      </div>
    );
  }

  const isLong = book.description?.length > maxLength;
  const visibleDesc = showMore 
    ? book.description 
    : book.description?.slice(0, maxLength);


return (
  <div className="min-h-screen bg-gray-50 py-8">
    <div className="max-w-6xl mx-auto px-4">
      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="mb-6 inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Kembali
      </button>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="grid md:grid-cols-5 gap-8 p-8">
          {/* Book Cover Section */}
          <div className="md:col-span-2">
            <div className="sticky top-8">
              <div className="relative perspective">
                <div className="relative transform">
                  {/* Shadow buku */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-400 to-gray-600 rounded-r-lg transform translate-x-2 translate-y-2 opacity-30"></div>
                  
                  {/* Spine buku */}
                  <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-gray-700 to-gray-600 rounded-l-lg"></div>
                  
                  {/* Cover buku */}
                  <div className="relative bg-white rounded-r-lg overflow-hidden shadow-2xl aspect-[2/3] border-l-[6px] border-gray-700">
                    {book.cover ? (
                      <img 
                        src={`http://localhost:5000${book.cover}`} 
                        alt={book.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div 
                      className="w-full h-full items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50" 
                      style={{ display: book.cover ? 'none' : 'flex' }}
                    >
                      <div className="text-center p-8">
                        <div className="text-8xl mb-4">📚</div>
                        <div className="text-lg font-semibold text-gray-600 px-4">
                          {book.title}
                        </div>
                      </div>
                    </div>
                    
                    {/* Efek glossy */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                  </div>
                  
                  {/* Pages effect */}
                  <div className="absolute right-0 top-2 bottom-2 w-2 bg-gray-200 rounded-r-lg shadow-inner"></div>
                  <div className="absolute right-1 top-3 bottom-3 w-1 bg-gray-100 rounded-r-lg"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Book Info Section */}
          <div className="md:col-span-3">
            <div className="space-y-6">
              {/* Title & Author */}
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-3">
                  {book.title}
                </h1>
                <p className="text-xl text-gray-600">
                  by {book.author}
                </p>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
                  📚 {book.category_name || book.kategori_buku || 'General'}
                </span>
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-50 text-green-700 text-sm font-medium">
                  ✓ Stock: {book.stock}
                </span>
              </div>

              {/* Divider */}
              <hr className="border-gray-200" />

            {/* 📖 Deskripsi dengan Baca Selengkapnya */}
                  <div className="mt-4">
                    <h2 className="text-xl font-semibold text-gray-900 mb-3">Deskripsi</h2>

                    <p className="text-gray-600 text-lg leading-relaxed">
                      {visibleDesc}
                      {!showMore && isLong && "..."}
                    </p>

                    {isLong && (
                      <button
                        onClick={() => setShowMore(!showMore)}
                        className="text-blue-600 mt-2 font-medium hover:underline"
                      >
                        {showMore ? "Sembunyikan " : "Baca selengkapnya "}
                      </button>
                    )}
                  </div>

              {/* Additional Info */}
              {(book.penerbit || book.tahun_terbit) && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Informasi Tambahan
                  </h2>
                  <div className="grid grid-cols-2 gap-6">
                    {book.penerbit && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Penerbit</p>
                        <p className="text-gray-900 font-medium text-lg">{book.penerbit}</p>
                      </div>
                    )}
                    {book.tahun_terbit && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Tahun Terbit</p>
                        <p className="text-gray-900 font-medium text-lg">{book.tahun_terbit}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-colors shadow-lg shadow-blue-500/30 text-lg">
                  Pinjam Buku
                </button>
                <button className="px-6 py-4 border-2 border-gray-300 hover:border-red-300 hover:bg-red-50 text-gray-700 hover:text-red-500 font-semibold rounded-xl transition-colors text-2xl">
                  ❤️
                </button>
              </div>

              {/* Availability Status */}
              <div className="bg-gray-50 rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Status Ketersediaan</p>
                    <p className="font-semibold text-gray-900 text-lg">
                      {book.stock > 0 ? `${book.stock} buku tersedia` : 'Tidak tersedia'}
                    </p>
                  </div>
                  <div className={`w-4 h-4 rounded-full ${book.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}