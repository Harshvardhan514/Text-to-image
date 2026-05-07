"use client";

import { useState } from "react";

// Tailwind CSS spinner
function Spinner() {
  return (
    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setImage(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }

      setImage(data.image);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
          Text to Image
        </h1>
        <p className="text-zinc-400 text-center mb-8 text-sm">
          Generate stunning AI images for free
        </p>

        {/* Prompt textarea */}
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to generate…"
          className="w-full h-36 p-5 bg-zinc-900 border border-zinc-700 rounded-2xl text-zinc-100 placeholder-zinc-500 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-base leading-relaxed"
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleGenerate();
          }}
        />

        <p className="text-zinc-600 text-xs mt-2 ml-1">
          Press ⌘ + Enter to generate
        </p>

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className="mt-4 w-full py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-2xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 text-base shadow-lg shadow-purple-600/25"
        >
          {loading ? (
            <>
              <Spinner />
              Generating…
            </>
          ) : (
            "Generate"
          )}
        </button>

        {/* Error message */}
        {error && (
          <div className="mt-6 p-4 bg-red-900/30 border border-red-700/60 rounded-2xl text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Generated image */}
        {image && (
          <div className="mt-8">
            <img
              src={image}
              alt="Generated artwork"
              className="w-full rounded-2xl shadow-2xl shadow-purple-500/15"
            />
            <div className="flex justify-center mt-4">
              <a
                href={image}
                download="generated-image.png"
                className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-xl text-sm font-medium transition"
              >
                ⬇ Download
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
