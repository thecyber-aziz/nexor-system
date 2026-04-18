import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import HomePage from "./pages/HomePage"
import ServicesPage from "./pages/ServicesPage"
import ProductsPage from "./pages/ProductsPage"
import ContactPage from "./pages/ContactPage"
import HowWeWorkPage from "./pages/HowWeWorkPage"

function AppContent() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 font-sans text-slate-900 selection:bg-blue-500/20">
      <Navbar />

      <main className="relative z-10 min-h-[70vh] w-full">
        <div className="pointer-events-none absolute left-1/4 top-0 h-[500px] w-[500px] animate-blob rounded-full bg-blue-300 opacity-40 blur-[120px]" />
        <div className="animation-delay-2000 pointer-events-none absolute right-1/4 top-1/2 h-[600px] w-[600px] animate-blob rounded-full bg-purple-300 opacity-40 blur-[120px]" />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-we-work" element={<HowWeWorkPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}