export interface RarityStyle {
  text: string;
  bgAccent: string;
  bgDefault: string;
  borderColor: string;
}

export const getRarityStyle = (rarity: string): RarityStyle => {
  const styles: Record<string, RarityStyle> = {
    'Contraband': {
      text: 'text-[#e4aa33]',
      borderColor: '#e4aa33',
      bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(228,170,51,0.4)_0%,rgba(228,170,51,0.15)_15%,rgba(228,170,51,0.05)_35%,rgba(228,170,51,0.02)_55%,transparent_80%)]',
      bgDefault: 'bg-[#1a1408]',
    },
    'Extraordinary': {
      text: 'text-[#eb4b4b]',
      borderColor: '#eb4b4b',
      bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(235,75,75,0.4)_0%,rgba(235,75,75,0.15)_15%,rgba(235,75,75,0.05)_35%,rgba(235,75,75,0.02)_55%,transparent_80%)]',
      bgDefault: 'bg-[#1a0808]',
    },
    'Covert': {
      text: 'text-[#eb4b4b]',
      borderColor: '#eb4b4b',
      bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(235,75,75,0.4)_0%,rgba(235,75,75,0.15)_15%,rgba(235,75,75,0.05)_35%,rgba(235,75,75,0.02)_55%,transparent_80%)]',
      bgDefault: 'bg-[#1a0808]',
    },
    'Classified': {
      text: 'text-[#d32ce6]',
      borderColor: '#d32ce6',
      bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(211,44,230,0.4)_0%,rgba(211,44,230,0.15)_15%,rgba(211,44,230,0.05)_35%,rgba(211,44,230,0.02)_55%,transparent_80%)]',
      bgDefault: 'bg-[#15081a]',
    },
    'Restricted': {
      text: 'text-[#8847ff]',
      borderColor: '#8847ff',
      bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(136,71,255,0.4)_0%,rgba(136,71,255,0.15)_15%,rgba(136,71,255,0.05)_35%,rgba(136,71,255,0.02)_55%,transparent_80%)]',
      bgDefault: 'bg-[#0f081a]',
    },
    'Mil-Spec Grade': {
      text: 'text-[#4b69ff]',
      borderColor: '#4b69ff',
      bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(75,105,255,0.4)_0%,rgba(75,105,255,0.15)_15%,rgba(75,105,255,0.05)_35%,rgba(75,105,255,0.02)_55%,transparent_80%)]',
      bgDefault: 'bg-[#080a1a]',
    },
    'Industrial Grade': {
      text: 'text-[#5e98d9]',
      borderColor: '#5e98d9',
      bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(94,152,217,0.35)_0%,rgba(94,152,217,0.12)_15%,rgba(94,152,217,0.04)_35%,rgba(94,152,217,0.01)_55%,transparent_80%)]',
      bgDefault: 'bg-[#080f1a]',
    },
    'Consumer Grade': {
      text: 'text-[#b0c3d9]',
      borderColor: '#b0c3d9',
      bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(176,195,217,0.3)_0%,rgba(176,195,217,0.1)_15%,rgba(176,195,217,0.03)_35%,rgba(176,195,217,0.01)_55%,transparent_80%)]',
      bgDefault: 'bg-[#0a0f14]',
    },
  };

  return styles[rarity] ?? {
    text: 'text-[#b0c3d9]',
    borderColor: '#b0c3d9',
    bgAccent: 'bg-[radial-gradient(ellipse_150%_40%_at_top,rgba(176,195,217,0.3)_0%,rgba(176,195,217,0.1)_15%,rgba(176,195,217,0.03)_35%,rgba(176,195,217,0.01)_55%,transparent_80%)]',
    bgDefault: 'bg-[#0a0f14]',
  };
};