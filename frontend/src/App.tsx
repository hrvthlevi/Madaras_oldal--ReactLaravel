
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BirdProvider } from "./context/BirdContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import BirdSpecies from "./pages/BirdSpecies";
import BirdDetails from "./pages/BirdDetails";
import Habitats from "./pages/Habitats";
import HabitatDetails from "./pages/HabitatDetails";
import Knowledge from "./pages/Knowledge";
import ArticleDetails from "./pages/ArticleDetails";
import { HabitatProvider } from "./context/HabitatContext";

function App() {
  return (
    <BrowserRouter>
  <BirdProvider>
    <HabitatProvider>
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/madarak" element={<BirdSpecies />} />
          <Route path="/madarak/:slug" element={<BirdDetails />} />

          <Route path="/elohelyek" element={<Habitats />} />
          <Route path="/elohelyek/:slug" element={<HabitatDetails />} />

          <Route path="/tudastar" element={<Knowledge />} />
          <Route path="/tudastar/:slug" element={<ArticleDetails />} />
        </Routes>
      </main>

      <Footer />
    </HabitatProvider>
  </BirdProvider>
</BrowserRouter>
  );
}

export default App;
  