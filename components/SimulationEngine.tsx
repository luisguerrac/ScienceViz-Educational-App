
import React, { useEffect, useRef } from 'react';
import { Concept } from '../types';

interface SimulationProps {
  concept: Concept;
}

const SimulationEngine: React.FC<SimulationProps> = ({ concept }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      switch (concept.simulationType) {
        case 'dna':
          drawDNA(ctx, centerX, centerY, time);
          break;
        case 'atomic':
          drawAtom(ctx, centerX, centerY, time);
          break;
        case 'molecular':
          drawMolecules(ctx, centerX, centerY, time);
          break;
        case 'photosynthesis':
          drawPhotosynthesis(ctx, centerX, centerY, time);
          break;
        case 'ecosystem':
          drawEcosystem(ctx, centerX, centerY, time);
          break;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const drawDNA = (ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number) => {
      const strands = 2;
      const points = 20;
      const spacing = 20;
      const amplitude = 60;

      for (let i = 0; i < points; i++) {
        const y = cy - (points * spacing) / 2 + i * spacing;
        const phase = i * 0.5 + t;
        
        const x1 = cx + Math.sin(phase) * amplitude;
        const x2 = cx + Math.sin(phase + Math.PI) * amplitude;

        // Ladder rungs
        ctx.beginPath();
        ctx.strokeStyle = '#475569';
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        // Strands
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(x1, y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(x2, y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawAtom = (ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number) => {
      // Nucleus
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx, cy, 15, 0, Math.PI * 2);
      ctx.fill();
      
      // Orbits
      const orbits = 3;
      for (let i = 1; i <= orbits; i++) {
        const radius = i * 60;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
        ctx.ellipse(cx, cy, radius, radius * 0.4, t * 0.2 + i, 0, Math.PI * 2);
        ctx.stroke();

        // Electrons
        const angle = t * (2 / i);
        const ex = cx + Math.cos(angle) * radius;
        const ey = cy + Math.sin(angle) * radius * 0.4;
        
        // Rotate the point as well
        const rotX = cx + (ex - cx) * Math.cos(t * 0.2 + i) - (ey - cy) * Math.sin(t * 0.2 + i);
        const rotY = cy + (ex - cx) * Math.sin(t * 0.2 + i) + (ey - cy) * Math.cos(t * 0.2 + i);

        ctx.fillStyle = '#60a5fa';
        ctx.beginPath();
        ctx.arc(rotX, rotY, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawMolecules = (ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number) => {
      const atoms = [
        { x: -50, y: -30, color: '#ef4444', r: 25 },
        { x: 40, y: 50, color: '#f8fafc', r: 15 },
        { x: 60, y: -40, color: '#f8fafc', r: 15 },
      ];

      atoms.forEach(a => {
        const oscillX = a.x + Math.sin(t + a.x) * 5;
        const oscillY = a.y + Math.cos(t + a.y) * 5;

        // Bonds
        ctx.beginPath();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 4;
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + oscillX, cy + oscillY);
        ctx.stroke();

        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(cx + oscillX, cy + oscillY, a.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Center atom
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawPhotosynthesis = (ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number) => {
      // Sun
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(60, 60, 30, 0, Math.PI * 2);
      ctx.fill();
      
      // Rays
      for(let i=0; i<8; i++) {
        const angle = (i / 8) * Math.PI * 2 + t * 0.5;
        ctx.strokeStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(60 + Math.cos(angle) * 35, 60 + Math.sin(angle) * 35);
        ctx.lineTo(60 + Math.cos(angle) * 55, 60 + Math.sin(angle) * 55);
        ctx.stroke();
      }

      // Plant
      ctx.fillStyle = '#10b981';
      ctx.fillRect(cx - 5, cy, 10, 150);
      
      const drawLeaf = (lx: number, ly: number, angle: number) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(20, 0, 25, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      drawLeaf(cx, cy + 30, -0.5 + Math.sin(t) * 0.1);
      drawLeaf(cx, cy + 80, 0.5 + Math.sin(t + 1) * 0.1);

      // Energy particles (photons)
      const particleCount = 5;
      for (let i = 0; i < particleCount; i++) {
        const progress = ((t * 0.5 + i / particleCount) % 1);
        const px = 60 + (cx - 60) * progress;
        const py = 60 + (cy - 60) * progress;
        ctx.fillStyle = 'rgba(251, 191, 36, 0.6)';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawEcosystem = (ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number) => {
      // Soil
      ctx.fillStyle = '#451a03';
      ctx.fillRect(0, cy + 100, canvas.width, 100);

      // Water
      ctx.fillStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x += 10) {
        const y = cy + 100 + Math.sin(x * 0.02 + t) * 5;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.fill();

      // Organisms (represented by moving shapes)
      const organisms = [
        { x: cx - 100, y: cy + 50, color: '#f43f5e', type: 'predator' },
        { x: cx + 100, y: cy + 70, color: '#10b981', type: 'prey' },
      ];

      organisms.forEach((o, i) => {
        const ox = o.x + Math.sin(t * (i + 1)) * 50;
        const oy = o.y + Math.cos(t * (i + 0.5)) * 20;
        ctx.fillStyle = o.color;
        ctx.beginPath();
        ctx.arc(ox, oy, 10, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const handleResize = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [concept]);

  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-900/50 rounded-2xl border border-slate-700/50">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur border border-slate-700 p-3 rounded-lg">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Active Simulation</h3>
        <p className="text-lg font-bold text-slate-200">{concept.name}</p>
      </div>
      <div className="absolute bottom-4 right-4 flex gap-2">
        <button className="p-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-full transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
        </button>
        <button className="p-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-full transition-colors">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default SimulationEngine;
