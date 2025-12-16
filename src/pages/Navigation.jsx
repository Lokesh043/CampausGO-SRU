// src/pages/Navigation.jsx
import React, { useRef, useState, useEffect, useCallback } from "react";
import {
  GoogleMap,
  Marker,
  DirectionsRenderer,
  InfoWindow,
  OverlayView,
  useJsApiLoader,
} from "@react-google-maps/api";

/*
  Navigation.jsx
  - Tailwind-styled single-page navigation component
  - Live user location (watchPosition)
  - Center / Navigate to campus points (DirectionsService)
  - SRiX pulsing overlay (clickable)
  - Voice step-by-step playback (Web Speech API)
  - Requires: @react-google-maps/api, Tailwind CSS, VITE_GOOGLE_MAPS_KEY in .env
*/

const LOCATIONS = {
  // SR University / Warangal campus coordinates (SRiX pin used)
  srix: { lat: 18.089635, lng: 79.467962, name: "SRiX (SR Innovation Exchange)", type: "sr" },
  block1: { lat: 18.089010, lng: 79.467555, name: "Academic Block 1", type: "academic" },
  block2: { lat: 18.088655, lng: 79.468846, name: "Academic Block 2", type: "academic" },
  block3: { lat: 18.088199, lng: 79.470901, name: "Academic Block 3", type: "academic" },
  library: { lat: 18.089393, lng: 79.468981, name: "Central Library", type: "library" },
};

const CENTER = { lat: 17.5992, lng: 78.1249 };
const MAP_CONTAINER_STYLE = { width: "100%", height: "680px" };

// small dark map theme (optional)
const DARK_MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] }
];

export default function Navigation() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
    libraries: ["places"],
  });

  const mapRef = useRef(null);
  const [activeKey, setActiveKey] = useState(null);
  const [userLoc, setUserLoc] = useState(null);
  const [directions, setDirections] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [isDark, setIsDark] = useState(false);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const speechStepsRef = useRef([]);

  // live user location
  useEffect(() => {
    if (!navigator.geolocation) return;
    const id = navigator.geolocation.watchPosition(
      (pos) => setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => console.warn("geolocation watch error", err),
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 5000 }
    );
    return () => navigator.geolocation.clearWatch(id);
  }, []);

  const onMapLoad = useCallback((map) => {
    mapRef.current = map;
  }, []);

  const centerOn = useCallback((key) => {
    const loc = LOCATIONS[key];
    if (!loc || !mapRef.current) return;
    mapRef.current.panTo(loc);
    mapRef.current.setZoom(18);
    setActiveKey(key);
  }, []);

  const computeRoute = useCallback(
    (key) => {
      const dest = LOCATIONS[key];
      if (!dest) return;
      const origin = userLoc || (mapRef.current ? mapRef.current.getCenter().toJSON() : CENTER);
      if (!origin) return alert("Waiting for your location — enable GPS or allow location access.");

      const service = new window.google.maps.DirectionsService();
      service.route(
        { origin, destination: dest, travelMode: window.google.maps.TravelMode.WALKING },
        (res, status) => {
          if (status === "OK" && res) {
            setDirections(res);
            try { mapRef.current.fitBounds(res.routes[0].bounds); } catch {}
            const leg = res.routes[0].legs[0];
            setRouteInfo({ distance: leg.distance?.text, duration: leg.duration?.text });
            // prepare speech steps
            speechStepsRef.current = (leg.steps || []).map((s) => (s.instructions || "").replace(/<[^>]+>/g, ""));
            setActiveKey(key);
          } else {
            alert("Route not available: " + status);
          }
        }
      );
    },
    [userLoc]
  );

  const playVoice = () => {
    if (!speechStepsRef.current?.length) {
      alert("No route steps prepared. Click 'Navigate' first.");
      return;
    }
    window.speechSynthesis.cancel();
    setVoicePlaying(true);
    let delay = 0;
    speechStepsRef.current.forEach((text, i) => {
      const utter = new SpeechSynthesisUtterance(`${i + 1}. ${text}`);
      utter.lang = "en-IN";
      setTimeout(() => window.speechSynthesis.speak(utter), delay);
      delay += 2000;
    });
    setTimeout(() => setVoicePlaying(false), delay + 500);
  };

  const stopVoice = () => {
    window.speechSynthesis.cancel();
    setVoicePlaying(false);
  };

  const clearRoute = () => {
    setDirections(null);
    setRouteInfo(null);
    stopVoice();
  };

  const openInMaps = (key) => {
    const loc = LOCATIONS[key];
    if (!loc) return;
    const url = `https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`;
    window.open(url, "_blank", "noreferrer");
  };

  if (!isLoaded) return <div className="p-8 text-center">Loading map…</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-sruBlue">Campus Navigation</h1>
            <p className="text-sm text-gray-500 mt-1">Outdoor navigation — tap a place and press Navigate</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setIsDark((v) => !v)}
              className="px-3 py-1 rounded bg-sruBlue text-white text-sm shadow"
            >
              {isDark ? "Light" : "Dark"}
            </button>

            <div className="bg-white px-4 py-2 rounded-full border shadow text-sm">
              {routeInfo ? `${routeInfo.distance} · ${routeInfo.duration}` : "No route"}
            </div>
          </div>
        </header>

        <div className="bg-white rounded-2xl shadow overflow-hidden border">
          <div className="md:flex">
            <aside className="md:w-80 p-4 border-r">
              <div className="space-y-3">
                {Object.keys(LOCATIONS).map((k) => (
                  <div key={k} className="flex items-center justify-between bg-slate-50 p-3 rounded-md">
                    <div>
                      <div className="font-medium text-slate-800">{LOCATIONS[k].name}</div>
                      <div className="text-xs text-gray-500">{k}</div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => centerOn(k)}
                        className="px-2 py-1 bg-sruBlue text-white rounded text-xs"
                      >
                        Center
                      </button>
                      <button
                        onClick={() => computeRoute(k)}
                        className="px-2 py-1 bg-slate-800 text-white rounded text-xs"
                      >
                        Navigate
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <button
                  onClick={() => { if (mapRef.current) { mapRef.current.panTo(CENTER); mapRef.current.setZoom(16); } }}
                  className="w-full px-4 py-2 bg-emerald-600 text-white rounded"
                >
                  Recenter Campus
                </button>

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => (voicePlaying ? stopVoice() : playVoice())}
                    className="flex-1 px-3 py-2 bg-sruBlue text-white rounded"
                  >
                    {voicePlaying ? "Stop Voice" : "Play Voice"}
                  </button>
                  <button onClick={clearRoute} className="px-3 py-2 bg-gray-100 rounded">Clear</button>
                </div>

                <div className="text-xs text-gray-500 mt-3">
                  Live location updates require allowing location in browser.
                </div>
              </div>
            </aside>

            <div className="flex-1 relative">
              <GoogleMap
                mapContainerStyle={MAP_CONTAINER_STYLE}
                center={CENTER}
                zoom={16}
                onLoad={onMapLoad}
                options={{ styles: isDark ? DARK_MAP_STYLE : undefined, streetViewControl: false, mapTypeControl: false }}
              >
                {/* SRiX pulsing overlay */}
                <OverlayView position={LOCATIONS.srix} mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}>
                  <div
                    role="button"
                    onClick={() => setActiveKey("srix")}
                    className="cursor-pointer -translate-x-1/2 -translate-y-1/2"
                    style={{ transform: "translate(-50%, -50%)" }}
                  >
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <span
                        style={{
                          position: "absolute",
                          width: 48,
                          height: 48,
                          borderRadius: "9999px",
                          background: "rgba(59,130,246,0.35)",
                          animation: "ping 1.2s cubic-bezier(.4,0,.6,1) infinite"
                        }}
                      />
                      <span className="relative inline-block w-8 h-8 bg-sruBlue rounded-full border-2 border-white shadow" />
                    </div>
                  </div>
                </OverlayView>

                {/* Markers */}
                {Object.keys(LOCATIONS).map((k) => k === "srix" ? null : (
                  <Marker key={k} position={LOCATIONS[k]} onClick={() => setActiveKey(k)} />
                ))}

                {/* user location */}
                {userLoc && (
                  <Marker
                    position={userLoc}
                    icon={{ url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png" }}
                    title="Your location"
                  />
                )}

                {/* directions */}
                {directions && <DirectionsRenderer directions={directions} />}

                {/* InfoWindow */}
                {activeKey && LOCATIONS[activeKey] && (
                  <InfoWindow position={LOCATIONS[activeKey]} onCloseClick={() => setActiveKey(null)}>
                    <div className="max-w-xs">
                      <div className="font-semibold">{LOCATIONS[activeKey].name}</div>
                      <div className="mt-2 flex gap-2">
                        <button onClick={() => centerOn(activeKey)} className="px-3 py-1 bg-sruBlue text-white rounded text-sm">Center</button>
                        <button onClick={() => computeRoute(activeKey)} className="px-3 py-1 bg-slate-800 text-white rounded text-sm">Navigate</button>
                        <button onClick={() => openInMaps(activeKey)} className="px-3 py-1 border rounded text-sm text-sruBlue">Open</button>
                      </div>
                    </div>
                  </InfoWindow>
                )}
              </GoogleMap>

              {/* floating small controls */}
              <div className="absolute left-4 bottom-4 md:bottom-6 md:left-6 flex flex-col gap-2">
                <button
                  onClick={() => { if (mapRef.current) { mapRef.current.panTo(CENTER); mapRef.current.setZoom(16); } }}
                  className="px-3 py-2 bg-white rounded-full shadow"
                >
                  Recenter
                </button>
                <button onClick={() => setIsDark(v => !v)} className="px-3 py-2 bg-white rounded-full shadow">{isDark ? "Light" : "Dark"}</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* small keyframe for ping (Tailwind may already include animate-ping; keep safe fallback) */}
      <style>{`
        @keyframes ping {
          0% { transform: scale(1); opacity: 1; }
          75% { transform: scale(1.8); opacity: 0.2; }
          100% { transform: scale(2); opacity: 0; }
        }
        .text-sruBlue { color: #0550C5; }
        .bg-sruBlue { background-color: #0550C5; }
      `}</style>
    </div>
  );
}
