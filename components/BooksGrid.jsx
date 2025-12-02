'use client';

import { useRouter } from 'next/navigation';

// Komponen BooksGrid - Grid untuk menampilkan daftar buku
export default function BooksGrid({ books, isLoading }) {
  const router = useRouter();
  const booksArray = Array.isArray(books) ? books : [];

  if (isLoading) {
    return (
      <div className="text-center py-12 text-gray-500">
        Loading books...
      </div>
    );
  }

  if (booksArray.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        Tidak ada buku dalam kategori ini
      </div>
    );
  }

  // Handler untuk navigasi ke detail buku
  const handleBookClick = (bookId) => {
    router.push(`/main/books/${bookId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {booksArray.map((book) => (
          <div
            key={book.id}
            className="cursor-pointer group"
            onClick={() => handleBookClick(book.id)}
          >
            {/* Book Cover dengan efek 3D */}
            <div className="relative mb-3 perspective">
              <div className="relative transform transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-y-3">
                {/* Shadow buku */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-400 to-gray-600 rounded-r-lg transform translate-x-1 translate-y-1 opacity-30"></div>
                
                {/* Spine buku (punggung buku) */}
                <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-gray-700 to-gray-600 rounded-l-sm"></div>
                
                {/* Cover buku */}
                <div className="relative bg-white rounded-r-lg overflow-hidden shadow-lg aspect-[2/3] border-l-4 border-gray-700">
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
                    <div className="text-center p-4">
                      <div className="text-5xl mb-2">📚</div>
                      <div className="text-xs font-semibold text-gray-600 line-clamp-3">
                        {book.title}
                      </div>
                    </div>
                  </div>
                  
                  {/* Efek glossy */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                </div>
                
                {/* Pages effect (efek halaman samping) */}
                <div className="absolute right-0 top-1 bottom-1 w-1 bg-gray-200 rounded-r-sm shadow-inner"></div>
                <div className="absolute right-0.5 top-1.5 bottom-1.5 w-0.5 bg-gray-100 rounded-r-sm"></div>
              </div>
            </div>

            {/* Info buku */}
            <div className="px-1">
              <h3 className="font-bold text-gray-800 mb-1 line-clamp-2 text-sm leading-tight">
                {book.title}
              </h3>
              <p className="text-gray-500 text-xs mb-2 line-clamp-1">{book.author}</p>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium">
                  Stock: {book.stock}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}