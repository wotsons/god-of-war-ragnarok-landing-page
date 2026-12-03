import { Footer } from "@/components/sections/footer/Footer";
import { Header } from "@/components/sections/header/Header";
import { Hero } from "@/components/sections/hero/Hero";
import { Heroes } from "@/components/sections/heroes/Heroes";
import { Realm } from "@/components/sections/realm/Realm";
import { Weapons } from "@/components/sections/weapons/Weapons";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { MAIN_CONTENT_ID } from "@/content/navigation";

export default function Home() {
  return (
    <>
      <Header />
      <main
        id={MAIN_CONTENT_ID}
        tabIndex={-1}
        // The outline is inset because this element spans the whole viewport.
        className="focus-visible:-outline-offset-2"
      >
        <Hero />
        <Heroes />
        <Realm />
        <Weapons />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
