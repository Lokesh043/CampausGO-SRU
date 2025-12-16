// src/components/Gallery.jsx
import React, { useState } from "react";

export default function Gallery() {
  const items = [
    { src: "/srix.jpg", title: "SRiX Innovation" },
    { src: "/block1.jpg", title: "Block 1" },
    { src: "/block2.jpg", title: "Block 2" },
    { src: "/block3.jpg", title: "Block 3" },
  ];

  const [open, setOpen] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it, i) => (
          <button
            key={i}
            onClick={() => setOpen(it)}
            className="group bg-white rounded-xl overflow-hidden shadow hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 focus:outline-none"
          >
            <div className="relative w-full h-44">
              <img src={it.src} alt={it.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-90" />
              <div className="absolute left-3 bottom-3">
                <div className="px-3 py-1 rounded-md bg-white/10 text-white text-sm font-medium backdrop-blur">
                  {it.title}
                </div>
              </div>
            </div>
            <div className="p-3 text-left">
              <div className="text-sm font-medium text-sruBlue">{it.title}</div>
              <div className="text-xs text-slate-500 mt-1">Click to view</div>
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="dialog">
          <div className="bg-white rounded-xl overflow-hidden max-w-3xl w-full shadow-2xl">
            <div className="flex items-center justify-between p-3 border-b">
              <div className="text-lg font-medium text-slate-800">{open.title}</div>
              <button onClick={() => setOpen(null)} className="text-slate-600 hover:text-slate-900 px-3 py-1">Close</button>
            </div>
            <div className="p-4">
              <img src={open.src} alt={open.title} className="w-full h-[60vh] object-cover rounded" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
