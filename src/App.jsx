import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Quintas from "./components/Quintas/Quintas";
import Comodidades from "./components/Comodidades/Comodidades";
import Precios from "./components/Precios/Precios";
import Ubicacion from "./components/Ubicacion/Ubicacion";
import Faq from "./components/Faq/Faq";
import Footer from "./components/Footer/Footer";
import WhatsappFloat from "./components/WhatsappFloat/WhatsappFloat";

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-stone-950">
      <header className="absolute top-0 left-0 right-0 z-50">
        <Navbar />
      </header>

      <main>
        <Hero />
        <Quintas />
        <Comodidades />
        <Precios />
        <Ubicacion />
        <Faq />
      </main>

      <Footer />

      <WhatsappFloat />
    </div>
  );
}

export default App;