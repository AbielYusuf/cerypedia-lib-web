export default function Explore() {
    return (
        <section className="w-full py-20 bg-linear-to-b from-white to-blue-50">
  <div className="text-center mb-12">
    <h2 className="text-3xl font-bold text-gray-800">Explore Our Collection</h2>
    <p className="text-gray-500 mt-2">Discover books you can borrow anytime.</p>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto px-6">
    {[1,2,3,4,5,6,7,8].map((item) => (
      <div key={item} className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
        <img
          src="/demo-book.png"
          alt="book"
          className="w-40 h-56 object-cover rounded-md shadow"
        />
        <h4 className="text-sm mt-4 font-semibold text-gray-700">Book Title Example</h4>
        <p className="text-xs text-gray-500">Author Name</p>
      </div>
    ))}
  </div>
</section>
    );
}


