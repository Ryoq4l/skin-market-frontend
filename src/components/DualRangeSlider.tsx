import { useRef } from 'react';

interface DualRangeSliderProps {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  onCommit?: (value: [number, number]) => void;
  gradient: string;
  ticks?: number[];
}

export default function DualRangeSlider({
  min,
  max,
  step = 0.01,
  value,
  onChange,
  onCommit,
  gradient,
  ticks,
}: DualRangeSliderProps) {
  const [lo, hi] = value;
  const span = max - min || 1;
  const loPct = Math.min(100, Math.max(0, ((lo - min) / span) * 100));
  const hiPct = Math.min(100, Math.max(0, ((hi - min) / span) * 100));
  const latestRef = useRef(value);
  latestRef.current = value;

  const startDrag = () => {
    const stop = () => {
      onCommit?.(latestRef.current);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('mouseup', stop);
      window.removeEventListener('touchend', stop);
    };
    window.addEventListener('pointerup', stop);
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
  };

  return (
    <div
      className="relative h-6 select-none"
      onPointerDown={startDrag}
      onKeyUp={() => onCommit?.(latestRef.current)}
    >
      <div
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full shadow-[inset_0_1px_2px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.06)]"
        style={{ background: gradient }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-[#212125]/70"
        style={{ left: 0, width: `${loPct}%` }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-[#212125]/70"
        style={{ left: `${hiPct}%`, right: 0 }}
      />
      {ticks?.map((tick) => {
        const pct = Math.min(100, Math.max(0, ((tick - min) / span) * 100));
        return (
          <span
            key={tick}
            className="absolute top-1/2 -translate-y-1/2 w-px h-1.5 bg-white/35 pointer-events-none"
            style={{ left: `${pct}%` }}
          />
        );
      })}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={lo}
        aria-label="Minimum"
        onChange={(e) => onChange([Math.min(Number(e.target.value), hi), hi])}
        className="dual-range"
        style={{ zIndex: lo > (min + max) / 2 ? 5 : 3 }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={hi}
        aria-label="Maximum"
        onChange={(e) => onChange([lo, Math.max(Number(e.target.value), lo)])}
        className="dual-range"
        style={{ zIndex: 4 }}
      />
    </div>
  );
}
