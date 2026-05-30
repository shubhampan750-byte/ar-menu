"use client";

import Script from "next/script";

export default function ModelViewer({ src, iosSrc, alt }) {
  return (
    <div className="w-full h-72 bg-gray-100 rounded-xl overflow-hidden relative shadow-inner">
      
      {/* We use next/script to load the official library reliably on all mobile devices */}
      <Script 
        type="module" 
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js" 
      />

      <model-viewer
        src={src}
        ios-src={iosSrc}
        alt={alt}
        ar
        ar-modes="webxr scene-viewer quick-look"
        camera-controls
        auto-rotate
        shadow-intensity="1"
        style={{ width: "100%", height: "100%" }}
      >
        <button
          slot="ar-button"
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg font-bold hover:bg-blue-700 transition w-3/4 text-center"
        >
          View on your table
        </button>
      </model-viewer>
    </div>
  );
}