import React, { useEffect, useMemo, useState, useRef } from "react";

const ALL_ROOMS = [
  "3001","3002","3003","3004","3005","3006","3007","3008","3009","3010","3011","3012","3013","3014","3015","3016",
  "3101","3102","3103","3104","3105","3106","3107","3108","3111","3112","3113","3114","3115","3116","3117","3118",
  "3201","3202","3203","3204","3205","3206","3207","3208","3209","3212","3213","3215","3216","3217","3218","3219","3220","3221"
];

function roomToFolder(room) {
  const r = parseInt(room, 10);
  if (r >= 3000 && r < 3100) return "3-0";
  if (r >= 3100 && r < 3200) return "3-1";
  if (r >= 3200 && r < 3300) return "3-2";
  return "3-0";
}

function imageCandidates(room) {
  const f = roomToFolder(room);
  return [`/${f}/${room}.jpg`, `/${f}/${room}.png`, "/block-default.jpg"];
}

async function fetchRoomHtml(room, signal) {
  const url = `/api/room?room=${encodeURIComponent(room)}`;
  try {
    const res = await fetch(url, { signal });
    if (!res.ok) return { error: `HTTP ${res.status}` };
    return res.json();
  } catch (e) {
    if (e.name === 'AbortError') return { error: 'aborted' };
    return { error: e.message };
  }
}

export default function RoomViewer() {
  const [room, setRoom] = useState("3001");
  const [imgSrc, setImgSrc] = useState("/block-default.jpg");
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [useIframe, setUseIframe] = useState(true);
  const [data, setData] = useState(null);
  const [loadingHtml, setLoadingHtml] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  const rooms = useMemo(() => ALL_ROOMS, []);

  // Debounce helper
  useEffect(() => {
    const t = setTimeout(() => {
      if (!query) return setSuggestions([]);
      const q = query.trim();
      const matches = rooms.filter(r => r.includes(q)).slice(0, 20);
      setSuggestions(matches);
    }, 160);
    return () => clearTimeout(t);
  }, [query, rooms]);

  // Image loader with graceful fallback
  useEffect(() => {
    if (!room) return;
    let cancelled = false;
    setLoadingImage(true);
    (async () => {
      const candidates = imageCandidates(room);
      for (const src of candidates) {
        if (cancelled) return;
        const ok = await new Promise((resolve) => {
          const im = new Image();
          im.onload = () => resolve(true);
          im.onerror = () => resolve(false);
          im.src = src;
        });
        if (ok && !cancelled) {
          setImgSrc(src);
          setLoadingImage(false);
          return;
        }
      }
      if (!cancelled) setLoadingImage(false);
    })();
    return () => { cancelled = true; };
  }, [room]);

  // Fetch timetable HTML only in proxy mode
  useEffect(() => {
    if (!room || useIframe) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoadingHtml(true);
    setData(null);
    fetchRoomHtml(room, controller.signal).then((res) => {
      setData(res);
      setLoadingHtml(false);
    });
    return () => controller.abort();
  }, [room, useIframe]);

  function chooseRoom(r) {
    setRoom(r);
    setQuery("");
    setSuggestions([]);
    inputRef.current?.blur();
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && query) {
      const match = rooms.find(r => r === query.trim());
      if (match) chooseRoom(match);
    }
  }

  const timetableUrl = `https://timetable.sruniv.com/room_report?room=${encodeURIComponent(room)}`;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-semibold text-sruBlue mb-4">Room Timetable Viewer</h1>

      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="room-search" className="sr-only">Search room</label>
          <input
            id="room-search"
            ref={inputRef}
            className="w-full border rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-sruBlue"
            placeholder="Search room (e.g. 3001)"
            value={query}
            onChange={(e) => setQuery(e.target.value.replace(/\s+/g, ''))}
            onKeyDown={handleKeyDown}
            aria-autocomplete="list"
            aria-controls="room-suggestions"
            aria-expanded={suggestions.length > 0}
          />

          {suggestions.length > 0 && (
            <div id="room-suggestions" role="listbox" className="absolute z-50 mt-2 w-full bg-white border rounded-lg shadow max-h-56 overflow-auto">
              {suggestions.map(s => (
                <div
                  key={s}
                  role="option"
                  tabIndex={-1}
                  className="px-4 py-2 hover:bg-slate-50 cursor-pointer"
                  onMouseDown={() => chooseRoom(s)}
                >
                  {s}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Selected room</div>
                <div className="text-xl font-medium">{room}</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUseIframe(true)}
                  className={`px-3 py-1 rounded ${useIframe ? 'bg-sruBlue text-white shadow' : 'bg-white border'}`}
                >
                  Iframe
                </button>
                <button
                  onClick={() => setUseIframe(false)}
                  className={`px-3 py-1 rounded ${!useIframe ? 'bg-sruBlue text-white shadow' : 'bg-white border'}`}
                >
                  Proxy
                </button>
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden border h-64 md:h-full">
              {loadingImage && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/60">
                  <svg className="animate-spin h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10" strokeWidth="4" strokeOpacity="0.25"></circle><path d="M4 12a8 8 0 018-8" strokeWidth="4"></path></svg>
                </div>
              )}
              <img
                src={imgSrc}
                alt={`Room ${room}`}
                onError={() => setImgSrc('/block-default.jpg')}
                className="w-full h-64 md:h-full object-cover transition-opacity duration-200"
                draggable={false}
              />
            </div>

            <div className="flex gap-2">
              <a
                className="text-sm px-3 py-1 border rounded hover:bg-slate-50"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(room)}`}
                target="_blank"
                rel="noreferrer"
              >
                Locate
              </a>
              <button
                onClick={() => chooseRoom(room)}
                className="text-sm px-3 py-1 bg-sruBlue text-white rounded shadow"
              >
                Refresh
              </button>
            </div>
          </div>

          <div className="border rounded-lg p-3 h-64 md:h-full overflow-auto">
            {useIframe ? (
              <iframe
                title={`timetable-${room}`}
                src={timetableUrl}
                className="w-full h-full rounded"
                frameBorder="0"
                sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
              />
            ) : (
              <div className="flex flex-col h-full">
                {loadingHtml && (
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10" strokeWidth="4" strokeOpacity="0.25"></circle><path d="M4 12a8 8 0 018-8" strokeWidth="4"></path></svg>
                    Fetching timetable via proxy...
                  </div>
                )}

                {!loadingHtml && data?.error && (
                  <div className="text-sm text-red-600">Error: {data.error}</div>
                )}

                {!loadingHtml && data?.html && (
                  <div className="prose max-w-none text-sm" dangerouslySetInnerHTML={{ __html: data.html }} />
                )}

                {!loadingHtml && !data && (
                  <div className="text-sm text-gray-500">No data. Switch to Proxy mode to fetch sanitized HTML from your server.</div>
                )}

              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <div>Tip: use Proxy mode if the remote site blocks embedding.</div>
          <div>Mode: <span className="font-medium">{useIframe ? 'Iframe (fast)' : 'Proxy (sanitized)'}</span></div>
        </div>
      </div>
    </div>
  );
}
