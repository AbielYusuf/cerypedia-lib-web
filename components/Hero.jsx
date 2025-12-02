import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function Hero() {
  return (
    <section className="pt-40 px-10 flex flex-col md:flex-row items-center justify-between relative">
      <div className="max-w-xl">
        <h1 className={`${playfair.className} text-4xl md:text-5xl font-bold text-blue-900 leading-tight`}>
          Discover Knowledge Beyond the Stars
        </h1>

        <p className="mt-4 text-lg text-gray-700">
          Learn smarter, explore deeper.
        </p>

        <button className="mt-8 px-6 py-3 bg-blue-700 text-white rounded-lg text-lg font-semibold shadow hover:bg-blue-800 transition">
          Explore Catalog
        </button>
      </div>

      <div className="absolute md:static right-0 bottom-0 opacity-20 md:opacity-40 select-none">
        <img
          src="/silhouette-cerydra.png"
          alt="silhouette"
          className="w-64 md:w-96 object-contain"
        />
      </div>
    </section>
  );
}
