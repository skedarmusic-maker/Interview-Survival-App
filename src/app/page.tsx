"use client";

import { useState } from "react";
import InterviewBuilder from "@/components/InterviewBuilder";
import AccessGate from "@/components/AccessGate";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <AccessGate onAccessGranted={() => setIsAuthenticated(true)} />;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center py-10 relative overflow-hidden animate-in fade-in duration-700">
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        {/* Decorative Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/15 rounded-full blur-[120px]" />
      </div>

      <div className="text-center mb-10 space-y-4 px-4 z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg">
          Interview <span className="text-accent drop-shadow-[0_0_15px_rgba(217,70,239,0.5)]">Survival</span> App
        </h1>
        <p className="text-gray-400 max-w-lg mx-auto text-lg">
          Master your english interview with professional, tailored scripts.
        </p>
      </div>

      <InterviewBuilder />

      <footer className="mt-12 text-gray-600 text-sm z-10">
        &copy; 2026 Interview Survival App
      </footer>
    </main>
  );
}

