import { useState, useRef, useEffect, useCallback } from 'react';

/**
 * Vehicle 360° Drag Spinner.
 * – If spinImages (array ≥2) provided → full drag-to-rotate 360° experience.
 * – Otherwise → uses the car's real gallery images as pseudo-360 frames,
 *   with a premium CSS 3D perspective CSS-animated card as overlay hint.
 */
const Vehicle360Spinner = ({ spinImages = [], fallbackImages = [], fallbackImage }) => {
  // Prefer spinImages, else use the full gallery as frames
  const allFallback = fallbackImages.length > 0 ? fallbackImages : [fallbackImage].filter(Boolean);
  const has360 = spinImages.length >= 2;
  const frames = has360 ? spinImages : (allFallback.length > 1 ? allFallback : allFallback);

  const [frame, setFrame] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [dragHint, setDragHint] = useState(true);
  const autoRef = useRef(null);
  const containerRef = useRef(null);

  // Auto-rotate slowly until user interacts
  useEffect(() => {
    if (!autoPlay || frames.length < 2) return;
    autoRef.current = setInterval(() => {
      setFrame(f => (f + 1) % frames.length);
    }, 120);
    return () => clearInterval(autoRef.current);
  }, [autoPlay, frames.length]);

  // Hide drag hint after 3s
  useEffect(() => {
    const t = setTimeout(() => setDragHint(false), 3500);
    return () => clearTimeout(t);
  }, []);

  const stopAuto = useCallback(() => {
    setAutoPlay(false);
    setDragHint(false);
    clearInterval(autoRef.current);
  }, []);

  const onStart = useCallback((x) => {
    stopAuto();
    setDragging(true);
    setStartX(x);
  }, [stopAuto]);

  const onMove = useCallback((x) => {
    if (!dragging || frames.length < 2) return;
    const dx = x - startX;
    const sensitivity = 8;
    if (Math.abs(dx) > sensitivity) {
      const shift = dx > 0 ? -1 : 1;
      setFrame(f => {
        let next = (f + shift) % frames.length;
        if (next < 0) next = frames.length - 1;
        return next;
      });
      setStartX(x);
    }
  }, [dragging, startX, frames.length]);

  const onEnd = useCallback(() => setDragging(false), []);

  const totalFrames = frames.length;
  const progress = totalFrames > 1 ? ((frame / (totalFrames - 1)) * 100) : 0;

  const imgSrc = frames[frame] || '';

  return (
    <div
      ref={containerRef}
      className="w-full relative rounded-2xl overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl select-none"
      style={{ aspectRatio: '16/10' }}
      onMouseDown={e => { e.preventDefault(); onStart(e.clientX); }}
      onMouseMove={e => onMove(e.clientX)}
      onMouseUp={onEnd}
      onMouseLeave={onEnd}
      onTouchStart={e => onStart(e.touches[0].clientX)}
      onTouchMove={e => { e.preventDefault(); onMove(e.touches[0].clientX); }}
      onTouchEnd={onEnd}
      onDragStart={e => e.preventDefault()}
    >
      {/* Main image frame */}
      <img
        src={imgSrc}
        alt={`360 frame ${frame + 1}`}
        className={`w-full h-full object-cover transition-opacity duration-75 pointer-events-none ${dragging ? 'opacity-95' : 'opacity-100'}`}
        draggable={false}
      />

      {/* Dark vignette overlay for depth */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)' }} />

      {/* Badge top-left */}
      <div className="absolute top-4 left-4 z-20">
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-[11px] font-extrabold shadow-lg backdrop-blur-sm border
          ${has360 ? 'bg-red-600/90 border-red-400' : 'bg-blue-600/90 border-blue-400'}`}>
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          {has360 ? '360° LIVE SPIN' : '360° GALLERY SPIN'}
        </div>
      </div>

      {/* Frame counter top-right */}
      {totalFrames > 1 && (
        <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/10">
          {frame + 1} / {totalFrames}
        </div>
      )}

      {/* Drag progress bar at bottom */}
      {totalFrames > 1 && (
        <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Drag hint animation */}
      {dragHint && totalFrames > 1 && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="bg-black/70 backdrop-blur-sm text-white text-sm font-bold px-6 py-3 rounded-2xl flex items-center gap-3 animate-bounce shadow-2xl border border-white/20">
            <span className="text-xl">👆</span>
            <span>Drag left / right to spin 360°</span>
          </div>
        </div>
      )}

      {/* Auto-play / pause toggle */}
      {totalFrames > 1 && (
        <button
          className="absolute bottom-4 right-4 z-20 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-black/70 transition"
          onClick={() => setAutoPlay(a => !a)}
          title={autoPlay ? 'Pause auto-spin' : 'Play auto-spin'}
        >
          {autoPlay ? '⏸' : '▶'}
        </button>
      )}

      {/* Dot nav */}
      {totalFrames > 1 && totalFrames <= 20 && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-1">
          {frames.map((_, i) => (
            <button
              key={i}
              onClick={() => { stopAuto(); setFrame(i); }}
              className={`rounded-full transition-all duration-200 ${i === frame ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>
      )}

      {/* Cursor hint icon */}
      {totalFrames > 1 && (
        <div className={`absolute bottom-4 left-4 z-20 text-white/70 text-xs flex items-center gap-1.5 transition-opacity ${dragging ? 'opacity-0' : 'opacity-100'}`}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4M8 15l4 4 4-4" />
          </svg>
          <span className="font-semibold">Drag to rotate</span>
        </div>
      )}
    </div>
  );
};

export default Vehicle360Spinner;
