import { AudioProvider } from "@/components/AudioContext";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <AudioProvider>
      <Topbar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Stats />
      </main>
      <Footer />
    </AudioProvider>
  );
}
