export default function About() {
  return (
    <section className="w-full py-20 px-6 md:px-16 bg-[#C7D6F1]">
      {/* Title */}
      <div className="max-w-6xl mx-auto mb-10">
        <h2 className="text-2xl font-semibold text-gray-800">About</h2>
        <img src="cerypedia-logo.png" alt="logo" className="w-60" />
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto bg-[#B6C9E8] rounded-xl p-8 flex flex-col md:flex-row items-center gap-10 shadow-lg">
        
        {/* Left Illustration */}
        <div className="flex justify-center md:w-1/3">
          <img 
            src="/hand-book.png"   // <-- ganti ke nama file gambar tangan kamu
            alt="About Illustration"
            className="w-40 md:w-50 object-contain"
          />
        </div>

        {/* Right Card */}
        <div className="bg-white p-8 rounded-xl shadow-lg md:w-2/3">
          <h4 className="text-xl font-semibold text-gray-800 mb-4">
            What is Cerypedia?
          </h4>
          <p className="text-gray-700 leading-relaxed">
            Cerypedia is a digital library built for those who love stories
            that spark imagination and knowledge. Cerypedia aims to bring
            readers closer to light novels, manga, and other inspiring works —
            anywhere, anytime.
          </p>
        </div>

      </div>
    </section>
  );
}
