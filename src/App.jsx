import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loader from "./components/Loader";
import ScrollToTop from "./components/ScrollToTop";
import FloatingButtons from "./components/FloatingButtons";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Showcase from "./pages/Showcase";
import Catalog from "./pages/Catalog";

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Loader onComplete={() => setLoaded(true)} />
      <div style={{ visibility: loaded ? "visible" : "hidden" }}>
        <BrowserRouter>
          <ScrollToTop />
          <FloatingButtons />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/catalog" element={<Catalog />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
