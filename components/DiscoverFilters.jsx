export default function DiscoverFilters({ activeFilter, setActiveFilter, categories }) {
  // Pastikan categories adalah array, jika tidak set sebagai empty array
  const categoriesArray = Array.isArray(categories) ? categories : [];
  
  // Gabungkan "All" dengan kategori dari backend
  const filters = [
    { id: "All", nama_kategori: "All" },
    ...categoriesArray
  ];

  return (
    <div className="text-center mb-8">
      <p className="text-blue-600 text-sm font-medium mb-2">DISCOVER NOW</p>
      <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
        What Will You Discover?
      </h1>

      <div className="flex justify-center gap-6 flex-wrap">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`pb-2 font-medium transition ${
              activeFilter === filter.id
                ? "text-blue-900 border-b-2 border-blue-600"
                : "text-gray-400 hover:text-blue-700"
            }`}
          >
            {filter.nama_kategori}
          </button>
        ))}
      </div>
    </div>
  );
}