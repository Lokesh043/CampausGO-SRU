// src/pages/Home.jsx
import React from "react";
import Gallery from "../components/Gallery";

export default function Home() {
  return (
    <>
      <section
        className="h-[64vh] md:h-[72vh] lg:h-[78vh] relative flex items-center"
        style={{ backgroundImage: "linear-gradient(180deg, rgba(5,80,197,0.55), rgba(3,37,103,0.55)), url('/colleage.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="max-w-6xl mx-auto w-full px-6">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-6 shadow-xl">
            <div className="w-full md:w-2/3 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg leading-tight">
                CampusGo — SR University
              </h1>
              <p className="mt-4 text-slate-100/90 text-lg md:text-xl">
                Indoor & outdoor navigation, building timetables, and campus tours — built for students and visitors.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center">
                <a href="/navigation" className="inline-flex items-center justify-center px-5 py-3 bg-white text-sruBlue rounded-lg font-medium shadow hover:scale-105 transition transform">
                  Open Navigation
                </a>
                <a href="#explore" className="inline-flex items-center justify-center px-5 py-3 border border-white/30 text-white/90 rounded-lg hover:bg-white/5 transition">
                  Explore Gallery
                </a>
              </div>
            </div>

            <div className="w-full md:w-1/3 hidden md:block">
              <div className="rounded-xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
                <img src="/srix.jpg" alt="SRiX" className="w-full h-44 md:h-48 object-cover" />
                <div className="p-3 bg-gradient-to-t from-black/40 to-transparent text-white">
                  <div className="text-sm font-semibold">SRiX Innovation</div>
                  <div className="text-xs text-white/80">Innovation hub on campus</div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <div className="bg-white/8 text-white/90 px-4 py-2 rounded-full text-xs flex items-center gap-2 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3"/></svg>
              Live campus navigation • tap to start
            </div>
          </div>
        </div>
      </section>

      <section id="explore" className="py-12 bg-gradient-to-b from-white/40 to-white/0">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-2xl md:text-3xl font-semibold text-sruBlue mb-6">Explore SR University</h2>
          <p className="text-center text-sm text-slate-600 mb-6">Beautiful campus views & building quick-access — click any card to open larger view.</p>
          <Gallery />
        </div>
      </section>
    </>
  );
}
