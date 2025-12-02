import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Explore from "@/components/Explore";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Wcu from "@/components/Wcu";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-linear-to-br from-white to-blue-100 text-gray-900"
    >
      <Navbar />
      <Hero />
      <Explore />
      <About />
      <Contact />
      <Wcu />
      <Footer />
    </div>
  );
}
