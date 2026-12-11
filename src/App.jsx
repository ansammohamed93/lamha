import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Work from "./pages/Work.jsx";
import Series from "./pages/Series.jsx";
import Packages from "./pages/Packages.jsx";
import Studio from "./pages/Studio.jsx";
import Contact from "./pages/Contact.jsx";
import { useLang } from "./hooks/useLang.jsx";

export default function App() {
  const { dir, t } = useLang();
  return (
    <div className="app" dir={dir}>
      <a className="skip" href="#main">{t.common.skip}</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<Series />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
