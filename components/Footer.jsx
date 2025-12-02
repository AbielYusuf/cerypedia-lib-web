export default function Footer() {
  return (
    <footer className="mt-20 py-10 bg-blue-900/10 backdrop-blur-sm border-t border-blue-200">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">

        {/* Left — Brand */}
        <div>
          <h2 className="text-2xl font-bold text-blue-900">Cerypedia</h2>
          <p className="text-gray-600 text-sm mt-2 max-w-xs">
            Your gateway to limitless knowledge and seamless book borrowing.
          </p>
        </div>

        {/* Middle — Navigation */}
        <div className="flex flex-col text-gray-700 text-sm space-y-2">
          <a href="#" className="hover:text-blue-800 transition">Home</a>
          <a href="#" className="hover:text-blue-800 transition">Catalog</a>
          <a href="#" className="hover:text-blue-800 transition">About</a>
          <a href="#" className="hover:text-blue-800 transition">Contact</a>
        </div>

        {/* Right — Socials */}
        <div className="flex space-x-4 text-blue-900">
          <i className="lucide lucide-instagram text-xl"></i>
          <i className="lucide lucide-message-circle text-xl"></i>
          <i className="lucide lucide-disc text-xl"></i>
        </div>

      </div>

      <p className="text-center text-gray-500 text-sm mt-10">
        © {new Date().getFullYear()} Cerypedia. All rights reserved.
      </p>
    </footer>
  );
}
