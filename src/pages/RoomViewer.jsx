import React, { useEffect, useMemo, useState } from "react";

const FLOORS = {
  ground: {
    id: "ground",
    label: "Ground Floor",
    image: "/indoor/block1-ground.jpg",
    hotspots: [
      { room: "3001", left: "12%", top: "18%", w: 56, h: 36 },
      { room: "3002", left: "38%", top: "18%", w: 56, h: 36 },
      { room: "3003", left: "64%", top: "18%", w: 56, h: 36 },
      { room: "3010", left: "12%", top: "62%", w: 56, h: 36 },
      { room: "3011", left: "38%", top: "62%", w: 56, h: 36 },
    ],
  },
  first: {
    id: "first",
    label: "First Floor",
    image: "/indoor/block1-first.jpg",
    hotspots: [
      { room: "3101", left: "12%", top: "18%", w: 56, h: 36 },
      { room: "3102", left: "38%", top: "18%", w: 56, h: 36 },
      { room: "3103", left: "64%", top: "18%", w: 56, h: 36 },
      { room: "3110", left: "12%", top: "62%", w: 56, h: 36 },
      { room: "3111", left: "38%", top: "62%", w: 56, h: 36 },
    ],
  },
  second: {
    id: "second",
    label: "Second Floor",
    image: "/indoor/block1-second.jpg",
    hotspots: [
      { room: "3201", left: "12%", top: "18%", w: 56, h: 36 },
      { room: "3202", left: "38%", top: "18%", w: 56, h: 36 },
      { room: "3203", left: "64%", top: "18%", w: 56, h: 36 },
      { room: "3210", left: "12%", top: "62%", w: 56, h: 36 },
      { room: "3211", left: "38%", top: "62%", w: 56, h: 36 },
    ],
  },
};

export default function Indoor() {
  const [floor, setFloor] = useState(FLOORS.ground.id);
  const [selectedRoom, setSelectedRoom] = useState("");
  const [query, setQuery] = useState("");
  const [showIframe, setShowIframe] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const current = useMemo(() => FLOORS[floor], [floor]);

  useEffect(() => {
    if (query === "") return;
    const exact = current.hotspots.find((h) => h.room === query.trim());
    if (exact) {
      setSelectedRoom(exact.room);
      setShowModal(true);
    }
  }, [query, current]);

  const suggestions = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return Object.values(FLOORS)
      .flatMap((f) => f.hotspots.map((h) => ({ room: h.room, floor: f.id })))
      .filter((r) => r.room.includes(q))
      .slice(0, 12);
  }, [query]);

  function openRoom(room) {
    setSelectedRoom(room);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setSelectedRoom("");
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold text-sruBlue mb-4">Indoor — Block 1 floorplan</h1>

      <div className="bg-white rounded-2xl shadow-card-lg border p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="md:w-2/3">
            <div className="flex items-center justify-between mb-3 gap-3">
              <div className="flex gap-2">
                {Object.values(FLOORS).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFloor(f.id)}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      floor === f.id ? "bg-sruBlue text-white shadow" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search room (e.g. 3001)"
                  className="px-3 py-2 border rounded-md text-sm w-48"
                />

                <button
                  onClick={() => setShowIframe((v) => !v)}
                  className="px-3 py-2 bg-white border rounded-md text-sm hover:bg-slate-50"
                >
                  {showIframe ? "Iframe" : "Proxy"}
                </button>
              </div>
            </div>

            <div className="relative bg-slate-100 rounded-lg overflow-hidden shadow">
              <img src={current.image} alt={current.label} className="w-full h-[560px] object-contain" />

              {current.hotspots.map((h) => (
                <button
                  key={h.room}
                  onClick={() => openRoom(h.room)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: h.left,
                    top: h.top,
                    width: h.w,
                    height: h.h,
                    background: "rgba(3,37,103,0.12)",
                    border: "2px solid rgba(5,80,197,0.18)",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  aria-label={`Room ${h.room}`}
                >
                  <span className="text-xs font-medium text-sruBlue">{h.room}</span>
                </button>
              ))}
            </div>
          </div>

          <aside className="md:w-1/3 space-y-4">
            <div className="bg-slate-50 p-3 rounded-lg border">
              <div className="text-sm text-slate-600 mb-2">Selected</div>
              <div className="flex items-center gap-3">
                <div className="text-lg font-medium text-slate-800">{selectedRoom || "—"}</div>
                {selectedRoom && (
                  <div className="flex gap-2 ml-auto">
                    <button
                      onClick={() => setShowModal(true)}
                      className="px-3 py-1 bg-sruBlue text-white rounded text-sm"
                    >
                      View timetable
                    </button>
                    <a
                      className="px-3 py-1 bg-white border rounded text-sm"
                      href={`https://www.google.com/maps/search/?api=1&query=${selectedRoom}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Locate
                    </a>
                  </div>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-2">Tap a room on the plan or search to open its timetable.</div>
            </div>

            <div className="bg-white p-3 rounded-lg border">
              <div className="text-sm text-slate-600 mb-2">Rooms on this floor</div>
              <div className="grid grid-cols-2 gap-2">
                {current.hotspots.map((h) => (
                  <button
                    key={h.room}
                    onClick={() => openRoom(h.room)}
                    className="text-left px-3 py-2 rounded-md border hover:bg-slate-50 text-sm"
                  >
                    <div className="font-medium text-slate-800">{h.room}</div>
                    <div className="text-xs text-gray-500">{current.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg border text-sm text-gray-600">
              <div className="font-medium mb-1">Tips</div>
              <ul className="list-disc ml-5 space-y-1">
                <li>Click a highlighted room to view its timetable.</li>
                <li>Use the floor buttons to switch levels.</li>
                <li>Toggle Iframe/Proxy if external page blocks embedding.</li>
              </ul>
            </div>

            {suggestions.length > 0 && (
              <div className="bg-white p-3 rounded-lg border">
                <div className="text-sm text-slate-600 mb-2">Suggestions</div>
                <div className="flex flex-col gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={`${s.room}-${s.floor}`}
                      onClick={() => {
                        setFloor(s.floor);
                        setTimeout(() => openRoom(s.room), 120); // small delay to switch floor then open
                        setQuery("");
                      }}
                      className="text-left px-3 py-2 rounded-md border hover:bg-slate-50 text-sm"
                    >
                      <div className="font-medium text-slate-800">{s.room}</div>
                      <div className="text-xs text-gray-500">{FLOORS[s.floor].label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>

      {showModal && selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-xl w-full max-w-4xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <div>
                <div className="text-lg font-semibold text-slate-800">Room {selectedRoom}</div>
                <div className="text-xs text-gray-500">Timetable</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setShowIframe((v) => !v);
                  }}
                  className="px-3 py-1 rounded-md border text-sm"
                >
                  {showIframe ? "Iframe" : "Proxy"}
                </button>
                <button onClick={closeModal} className="px-3 py-1 rounded-md text-sm">Close</button>
              </div>
            </div>

            <div className="p-4">
              {showIframe ? (
                <div className="w-full h-[70vh] border rounded overflow-hidden">
                  <iframe
                    src={`https://timetable.sruniv.com/room_report?room=${encodeURIComponent(selectedRoom)}`}
                    title={`timetable-${selectedRoom}`}
                    className="w-full h-full"
                    frameBorder="0"
                    sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
                  />
                </div>
              ) : (
                <div className="w-full h-[70vh] border rounded overflow-auto p-4">
                  <div className="text-sm text-gray-600">Fetched content (proxy required):</div>
                  <div className="mt-3">
                    <code className="text-xs text-red-500">Note: Proxy endpoint /api/room required to fetch and sanitize HTML server-side.</code>
                    <div className="mt-2 text-sm text-gray-700">
                      If you have a server proxy at <span className="font-mono">/api/room?room=ROOM</span> the HTML will be displayed here.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
