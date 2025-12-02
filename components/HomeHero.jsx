import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function HomeHero() {
  return (
    <section className="w-full bg-linear-to-br pt-10 from-white to-blue-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col md:flex-row items-center justify-between gap-12">

        {/* LEFT */}
        <div className="flex-1">
          <h1 className={`${playfair.className} text-4xl md:text-5xl font-bold text-[#12345a] leading-tight`}>
            Discover Knowledge <br /> Beyond the Stars
          </h1>

          <p className="mt-6 text-lg text-gray-700">
            Learn smarter, explore deeper.
          </p>

          <button className="mt-8 bg-[#1c6b8d] text-white px-6 py-3 rounded-lg shadow-lg hover:bg-[#185c78] duration-200">
            Explore Catalog
          </button>
        </div>

        {/* RIGHT */}
        <div className="flex-1 flex items-center justify-center gap-6">
          <img
            src="/mushoku-tensei-depan.png"
            className="w-34 md:w-52 drop-shadow-xl"
          />
          <img
            src="/mushoku-tensei-nyerong.png"
            className="w-30 md:w-32 drop-shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
