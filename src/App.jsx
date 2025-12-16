import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Navigation from "./pages/Navigation";
import Indoor from "./pages/Indoor";
import Contact from "./pages/Contact";
import RoomCompare from "./pages/RoomCompare";
import RoomViewer from "./pages/RoomViewer";
// import RoomViewerUpgraded from "./pages/RoomViewerUpgraded";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/navigation" element={<Navigation />} />
          <Route path="/indoor" element={<Indoor />} />
          <Route path="/compare" element={<RoomCompare />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/compare" element={<RoomViewer />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
