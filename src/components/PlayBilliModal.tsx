import React, { useEffect, useRef, useState } from 'react';
import { X, RotateCcw, Volume2, VolumeX, Download, Sparkles } from 'lucide-react';

interface Marble {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glow: string;
  isPlayer: boolean;
  isOut: boolean;
}

interface PlayBilliModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApkModal: () => void;
}

export const PlayBilliModal: React.FC<PlayBilliModalProps> = ({ isOpen, onClose, onOpenApkModal }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [shots, setShots] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isAiming, setIsAiming] = useState(false);
  const [aimStart, setAimStart] = useState<{ x: number; y: number } | null>(null);
  const [aimCurrent, setAimCurrent] = useState<{ x: number; y: number } | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Marble state refs for continuous animation loop
  const marblesRef = useRef<Marble[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  // Sound synthesis via Web Audio API (zero external assets required)
  const playMarbleSound = (intensity: number) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Sharp glass marble "clink" tone
      const freq = 1200 + Math.random() * 400;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);

      const volume = Math.min(Math.max(intensity / 15, 0.08), 0.35);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch {
      // Audio might be blocked by browser policy until gesture
    }
  };

  const initGame = (width: number, height: number) => {
    const cx = width / 2;
    const cy = height / 2;
    const r = Math.min(width, height) * 0.42;

    const newMarbles: Marble[] = [
      // Player Striker Marble (positioned at the bottom)
      {
        id: 0,
        x: cx,
        y: cy + r * 0.72,
        vx: 0,
        vy: 0,
        radius: 17,
        color: '#06b6d4', // Cyan glass
        glow: '#22d3ee',
        isPlayer: true,
        isOut: false,
      },
      // Target Marbles in traditional Sudanese center ring
      {
        id: 1,
        x: cx - 24,
        y: cy - 14,
        vx: 0,
        vy: 0,
        radius: 14,
        color: '#f59e0b', // Amber gold
        glow: '#fbbf24',
        isPlayer: false,
        isOut: false,
      },
      {
        id: 2,
        x: cx + 24,
        y: cy - 14,
        vx: 0,
        vy: 0,
        radius: 14,
        color: '#ef4444', // Red carnelian
        glow: '#f87171',
        isPlayer: false,
        isOut: false,
      },
      {
        id: 3,
        x: cx,
        y: cy + 20,
        vx: 0,
        vy: 0,
        radius: 14,
        color: '#10b981', // Emerald glass
        glow: '#34d399',
        isPlayer: false,
        isOut: false,
      },
      {
        id: 4,
        x: cx,
        y: cy - 36,
        vx: 0,
        vy: 0,
        radius: 14,
        color: '#8b5cf6', // Amethyst glass
        glow: '#a78bfa',
        isPlayer: false,
        isOut: false,
      },
    ];

    marblesRef.current = newMarbles;
    setScore(0);
    setShots(0);
  };

  const resetGame = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      initGame(canvas.width, canvas.height);
    }
  };

  // Main canvas animation loop
  useEffect(() => {
    if (!isOpen) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI displays
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = rect.width;
    const height = rect.height;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    initGame(width, height);

    const cx = width / 2;
    const cy = height / 2;
    const ringRadius = Math.min(width, height) * 0.42;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw desert sand ring background (earthen arena)
      const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, ringRadius);
      grad.addColorStop(0, '#261e16');
      grad.addColorStop(0.85, '#1e1710');
      grad.addColorStop(1, '#16100a');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
      ctx.fill();

      // Outer boundary earthen border
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#92400e';
      ctx.stroke();

      // Subtle concentric sand concentric grooves
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.2)';
      ctx.beginPath();
      ctx.arc(cx, cy, ringRadius * 0.65, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, ringRadius * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      // Center mark
      ctx.fillStyle = 'rgba(245, 158, 11, 0.4)';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();

      // 2. Physics update
      const friction = 0.982;
      const marbles = marblesRef.current;

      for (let i = 0; i < marbles.length; i++) {
        const m = marbles[i];
        if (m.isOut) continue;

        m.x += m.vx;
        m.y += m.vy;
        m.vx *= friction;
        m.vy *= friction;

        // Stop tiny drift
        if (Math.abs(m.vx) < 0.02) m.vx = 0;
        if (Math.abs(m.vy) < 0.02) m.vy = 0;

        // Check if out of ring
        const distFromCenter = Math.hypot(m.x - cx, m.y - cy);
        if (distFromCenter > ringRadius + m.radius) {
          if (!m.isPlayer && !m.isOut) {
            m.isOut = true;
            setScore((prev) => prev + 1);
            playMarbleSound(12);
          } else if (m.isPlayer) {
            // Player fell out, bounce gently off soft desert perimeter
            const angle = Math.atan2(m.y - cy, m.x - cx);
            m.x = cx + Math.cos(angle) * (ringRadius - m.radius);
            m.y = cy + Math.sin(angle) * (ringRadius - m.radius);
            m.vx = -m.vx * 0.4;
            m.vy = -m.vy * 0.4;
          }
        }
      }

      // Marble vs marble collisions
      for (let i = 0; i < marbles.length; i++) {
        for (let j = i + 1; j < marbles.length; j++) {
          const m1 = marbles[i];
          const m2 = marbles[j];
          if (m1.isOut || m2.isOut) continue;

          const dx = m2.x - m1.x;
          const dy = m2.y - m1.y;
          const dist = Math.hypot(dx, dy);
          const minDist = m1.radius + m2.radius;

          if (dist < minDist && dist > 0) {
            // Collision resolution
            const nx = dx / dist;
            const ny = dy / dist;

            // Separate marbles
            const overlap = minDist - dist;
            m1.x -= nx * overlap * 0.5;
            m1.y -= ny * overlap * 0.5;
            m2.x += nx * overlap * 0.5;
            m2.y += ny * overlap * 0.5;

            // Elastic impulse
            const kx = m1.vx - m2.vx;
            const ky = m1.vy - m2.vy;
            const p = 2 * (nx * kx + ny * ky) / 2;

            m1.vx -= p * nx * 0.95;
            m1.vy -= p * ny * 0.95;
            m2.vx += p * nx * 0.95;
            m2.vy += p * ny * 0.95;

            const impactSpeed = Math.hypot(kx, ky);
            if (impactSpeed > 0.5) {
              playMarbleSound(impactSpeed);
            }
          }
        }
      }

      // 3. Draw Marbles
      for (const m of marbles) {
        if (m.isOut) continue;

        // Marble shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.beginPath();
        ctx.arc(m.x + 3, m.y + 4, m.radius, 0, Math.PI * 2);
        ctx.fill();

        // Marble glow
        const glowGrad = ctx.createRadialGradient(
          m.x - m.radius * 0.3,
          m.y - m.radius * 0.3,
          2,
          m.x,
          m.y,
          m.radius
        );
        glowGrad.addColorStop(0, '#ffffff');
        glowGrad.addColorStop(0.3, m.glow);
        glowGrad.addColorStop(0.8, m.color);
        glowGrad.addColorStop(1, '#05080c');

        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();

        // Glass reflection highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.beginPath();
        ctx.arc(m.x - m.radius * 0.35, m.y - m.radius * 0.35, m.radius * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Draw Aiming line
      if (isDraggingRef.current && aimStart && aimCurrent) {
        const player = marbles[0];
        const pullX = aimStart.x - aimCurrent.x;
        const pullY = aimStart.y - aimCurrent.y;
        const power = Math.min(Math.hypot(pullX, pullY), 120);

        if (power > 5) {
          const angle = Math.atan2(pullY, pullX);
          const aimLength = power * 1.5;

          // Trajectory dashed laser
          ctx.save();
          ctx.setLineDash([6, 4]);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(player.x, player.y);
          ctx.lineTo(player.x + Math.cos(angle) * aimLength, player.y + Math.sin(angle) * aimLength);
          ctx.stroke();

          // Target reticle
          const endX = player.x + Math.cos(angle) * aimLength;
          const endY = player.y + Math.sin(angle) * aimLength;
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(endX, endY, 5, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isOpen, soundEnabled, aimStart, aimCurrent]);

  // Touch and Mouse handlers for aiming
  const getCanvasCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    const coords = getCanvasCoords(e);
    const player = marblesRef.current[0];
    if (!player) return;

    // Check if player clicked near player marble or anywhere on bottom
    const dist = Math.hypot(coords.x - player.x, coords.y - player.y);
    if (dist < player.radius * 3.5 || coords.y > player.y - 40) {
      setIsAiming(true);
      isDraggingRef.current = true;
      setAimStart(coords);
      setAimCurrent(coords);
    }
  };

  const handlePointerMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const coords = getCanvasCoords(e);
    setAimCurrent(coords);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current || !aimStart || !aimCurrent) {
      isDraggingRef.current = false;
      setIsAiming(false);
      return;
    }

    const player = marblesRef.current[0];
    if (player) {
      const pullX = aimStart.x - aimCurrent.x;
      const pullY = aimStart.y - aimCurrent.y;
      const power = Math.min(Math.hypot(pullX, pullY), 120);

      if (power > 10) {
        const angle = Math.atan2(pullY, pullX);
        const impulse = power * 0.18;
        player.vx = Math.cos(angle) * impulse;
        player.vy = Math.sin(angle) * impulse;

        setShots((s) => s + 1);
        playMarbleSound(6);
      }
    }

    isDraggingRef.current = false;
    setIsAiming(false);
    setAimStart(null);
    setAimCurrent(null);
  };

  if (!isOpen) return null;

  const totalTargets = 4;
  const isWon = score >= totalTargets;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#111722] border border-amber-500/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-[#0d121b]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-slate-950 font-bold text-sm shadow-sm">
              BL
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-base leading-tight">
                BILLI Web Duel Simulator
              </h3>
              <p className="text-xs text-slate-400">
                Aim striker, pull back, and knock marbles out of the sand ring
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close interactive game"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Game Stats & Controls Strip */}
        <div className="px-5 py-2.5 bg-[#090d14] border-b border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-slate-500 mr-1.5">Knocked Out:</span>
              <span className="font-semibold text-amber-400 font-mono">
                {score} / {totalTargets}
              </span>
            </div>
            <span className="text-slate-700" aria-hidden="true">·</span>
            <div>
              <span className="text-slate-500 mr-1.5">Shots:</span>
              <span className="font-semibold text-slate-200 font-mono">{shots}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-1.5 text-slate-400 hover:text-amber-400 rounded transition-colors"
              title={soundEnabled ? 'Mute sound' : 'Enable sound'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={resetGame}
              className="flex items-center gap-1 px-2.5 py-1 text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded transition-colors text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Canvas Arena Area */}
        <div className="relative w-full aspect-square bg-[#0c1017] touch-none select-none flex items-center justify-center p-3">
          <canvas
            ref={canvasRef}
            className="w-full h-full max-h-[420px] rounded-xl cursor-crosshair shadow-inner"
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={handlePointerUp}
            onTouchStart={handlePointerDown}
            onTouchMove={handlePointerMove}
            onTouchEnd={handlePointerUp}
          />

          {/* Victory Overlay */}
          {isWon && (
            <div className="absolute inset-0 bg-black/75 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center animate-in zoom-in-95 duration-200">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-display text-xl font-bold text-white mb-1">
                Arena Cleared!
              </h4>
              <p className="text-xs text-slate-300 max-w-xs mb-4">
                You knocked out all target marbles in {shots} shots! Experience the full depth with realistic 3D Sudanese arenas and online multiplayer on Android.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  onClick={resetGame}
                  className="px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Play Again
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onOpenApkModal();
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors flex items-center gap-1.5 shadow-md shadow-amber-500/20"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Full APK</span>
                </button>
              </div>
            </div>
          )}

          {/* Aim instruction badge */}
          {!isWon && shots === 0 && !isAiming && (
            <div className="absolute bottom-6 pointer-events-none bg-slate-900/80 backdrop-blur-xs border border-slate-700/60 px-3 py-1.5 rounded-full text-[11px] text-amber-300/90 shadow-sm animate-pulse">
              Drag back from blue striker marble to aim & strike
            </div>
          )}
        </div>

        {/* Footer info & APK trigger */}
        <div className="p-4 bg-[#0d121b] border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-400 hidden sm:block">
            <span>Mini Web Sandbox</span>
            <span className="mx-2 text-slate-600">·</span>
            <span>Real Android build has full 3D arenas</span>
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenApkModal();
            }}
            className="w-full sm:w-auto px-4 py-2 text-xs font-medium text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Official Android APK (24.8 MB)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
