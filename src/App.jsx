import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import FooterUnificado from "./components/FooterUnificado"; // ✅ nova importação
import Blog from "./components/Blog";
import Cop30 from "./components/Cop30"; // ✅ nova importação

function App() {
  return (
    <Router>
      <Routes>
        {/* Página inicial com Header e FooterUnificado */}
        <Route
          path="/"
          element={
            <>
              <Header />
              <HeroSection />
              <AboutSection />
              <ServicesSection />
              <FooterUnificado /> {/* substitui ContactSection + Footer */}
            </>
          }
        />
        
        {/* Blog sem Header e Footer do site */}
        <Route path="/blog" element={<Blog />} />

        {/* Cop30 sem Header e Footer do site */}
        <Route path="/cop30" element={<Cop30 />} /> {/* ✅ nova rota */}
      </Routes>
    </Router>
  );
}

export default App;