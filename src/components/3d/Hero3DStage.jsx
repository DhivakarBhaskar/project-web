import React, { useState, useRef } from 'react';

/**
 * Modern CSS 3D Animated Product Showcase Component
 * Renders an interactive floating 3D cube / geometric showcase with specular light reflection,
 * active rotation physics based on mouse movement, and particle glows.
 */
export default function Hero3DStage() {
  const [rotate, setRotate] = useState({ x: 12, y: -20 });
  const [isHovered, setIsHovered] = useState(false);
  const stageRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Smooth angle mapping
    setRotate({
      x: -(y / rect.height) * 35,
      y: (x / rect.width) * 40,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 12, y: -20 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[420px] lg:h-[500px] flex items-center justify-center perspective-1000 cursor-grab active:cursor-grabbing select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Background Ambient Glowing Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-600/30 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-1/3 w-60 h-60 bg-cyan-500/25 rounded-full blur-[90px] animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* 3D Floating Stage Container */}
      <div
        className="relative transition-transform duration-200 ease-out transform-style-3d"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Floating Ring 1 */}
        <div
          className="absolute -top-16 -left-16 w-80 h-80 border border-indigo-500/30 rounded-full animate-spin"
          style={{
            animationDuration: '25s',
            transform: 'translateZ(-40px) rotateX(70deg)',
          }}
        />

        {/* Floating Ring 2 */}
        <div
          className="absolute -top-24 -left-24 w-96 h-96 border border-cyan-400/20 rounded-full animate-spin"
          style={{
            animationDuration: '35s',
            animationDirection: 'reverse',
            transform: 'translateZ(-80px) rotateX(60deg)',
          }}
        />

        {/* Core 3D Glass Product Card Cube / Stage */}
        <div
          className="w-72 h-96 lg:w-80 lg:h-[420px] rounded-3xl p-6 relative flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-300"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: isHovered
              ? '0 30px 60px -12px rgba(99, 102, 241, 0.4), 0 0 30px rgba(6, 182, 212, 0.25)'
              : '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
            transform: 'translateZ(30px)',
          }}
        >
          {/* Specular Light Reflection Overlay */}
          <div
            className="absolute inset-0 opacity-40 pointer-events-none rounded-3xl"
            style={{
              background: 'linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, 0.3) 45%, transparent 60%)',
              transform: `translateX(${rotate.y * 3}px)`,
              transition: 'transform 0.1s ease-out',
            }}
          />

          {/* Top Badge */}
          <div className="flex justify-between items-center z-10">
            <span className="px-3 py-1 bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 font-semibold text-[11px] uppercase tracking-wider rounded-full backdrop-blur-md">
              3D Interactive Edition
            </span>
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          </div>

          {/* Floating Product Artwork Graphic */}
          <div
            className="relative my-auto flex items-center justify-center transition-transform duration-300"
            style={{ transform: 'translateZ(60px)' }}
          >
            {/* Holographic Glowing Sphere / Product Placeholder */}
            <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-indigo-600 via-cyan-400 to-purple-500 p-[2px] animate-float shadow-lg shadow-indigo-500/30">
              <div className="w-full h-full rounded-full bg-slate-950/80 backdrop-blur-md flex items-center justify-center relative overflow-hidden">
                {/* Internal Sphere Cyber Grid */}
                <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
                <span className="text-5xl drop-shadow-[0_10px_20px_rgba(99,102,241,0.8)]">👟</span>
              </div>
            </div>

            {/* Floating Price Tag Badge */}
            <div
              className="absolute -bottom-4 -right-2 bg-slate-900/90 border border-cyan-500/40 px-4 py-2 rounded-xl text-white font-bold text-sm shadow-xl backdrop-blur-md"
              style={{ transform: 'translateZ(90px)' }}
            >
              <span className="text-cyan-400 text-xs block font-normal">Starting at</span>
              $299.99
            </div>
          </div>

          {/* Bottom Detail Info */}
          <div className="z-10 space-y-1" style={{ transform: 'translateZ(40px)' }}>
            <h3 className="text-lg font-bold text-white tracking-wide">Veyora Cyber-Runner X</h3>
            <p className="text-xs text-slate-300">Quantum cushioned footwear designed for the future.</p>
          </div>
        </div>

        {/* 3D Stage Base Shadow */}
        <div
          className="w-64 h-12 bg-black/60 rounded-[100%] blur-xl absolute -bottom-16 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{ transform: 'rotateX(80deg) translateZ(-60px)' }}
        />
      </div>
    </div>
  );
}
