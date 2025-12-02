import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

import HomeDiscovery from "@/components/HomeDiscovery";
import HomeHero from "@/components/HomeHero";
import NavbarHome from "@/components/NavbarHome";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  console.log(session)
  return (
    <div className="min-h-screen bg-linear-to-br from-white to-blue-100 text-gray-900">
      <NavbarHome />
      <HomeHero />
      <HomeDiscovery />
    </div>
  );
}
