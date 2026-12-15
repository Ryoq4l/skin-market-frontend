import DualRangeSlider from '../DualRangeSlider';
import { FLOAT_GRADIENT, WEAR_PRESETS } from './constants';
import { fieldLabelClass, inputClass } from './filterStyles';

interface WearFilterProps {
  minFloat: string;
  maxFloat: string;
  sliderMin: number;
  sliderMax: number;
  onRangeChange: (value: [number, number]) => void;
  onRangeCommit: (value: [number, number]) => void;
  onMinChange: (value: string) => void;
  onMaxChange: (value: string) => void;
}

export default function WearFilter({
  minFloat,
  maxFloat,
  sliderMin,
  sliderMax,
  onRangeChange,
  onRangeCommit,
  onMinChange,
  onMaxChange,
}: WearFilterProps) {
  const isPresetActive = (min: number, max: number) =>
    minFloat !== '' &&
    maxFloat !== '' &&
    Math.abs(Number(minFloat) - min) < 0.0001 &&
    Math.abs(Number(maxFloat) - max) < 0.0001;

  return (
    <>
      <div className="mb-4">
        <DualRangeSlider
          min={0}
          max={1}
          step={0.01}
          value={[sliderMin, sliderMax]}
          onChange={onRangeChange}
          onCommit={onRangeCommit}
          gradient={FLOAT_GRADIENT}
          ticks={[0.07, 0.15, 0.38, 0.45]}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className={fieldLabelClass}>Minimum</label>
          <input
            type="number"
            min="0"
            max="1"
            step="0.01"
            placeholder="0.00"
            value={minFloat}
            onChange={(e) => onMinChange(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className={fieldLabelClass}>Maximum</label>
          <input
            type="number"
            min="0"
            max="1"
            step="0.01"
            placeholder="1.00"
            value={maxFloat}
            onChange={(e) => onMaxChange(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {WEAR_PRESETS.map((preset) => {
          const active = isPresetActive(preset.min, preset.max);
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => onRangeCommit([preset.min, preset.max])}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                active
                  ? 'bg-[#950740] text-white'
                  : 'bg-[#2A2A2E] text-[#B0B0B5] hover:bg-[#4E4E50] hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
