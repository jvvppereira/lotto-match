interface ResultBadgeProps {
  matches: number;
  tier: 'sena' | 'quina' | 'quadra' | 'none';
}

const TIER_CONFIG: Record<'sena' | 'quina' | 'quadra' | 'none', { label: string; color: string; bg: string }> = {
  sena: { label: 'SENA 🎉', color: 'text-green-700', bg: 'bg-green-100 border-green-200' },
  quina: { label: 'QUINA ✨', color: 'text-blue-700', bg: 'bg-blue-100 border-blue-200' },
  quadra: { label: 'QUADRA 🍀', color: 'text-amber-700', bg: 'bg-amber-100 border-amber-200' },
  none: { label: 'Sem acertos', color: 'text-gray-500', bg: 'bg-gray-100 border-gray-200' },
};

export function ResultBadge({ matches, tier }: ResultBadgeProps) {
  const config = TIER_CONFIG[tier];
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-semibold text-sm ${config.color} ${config.bg}`}>
      {matches} acerto{matches !== 1 ? 's' : ''} — {config.label}
    </span>
  );
}
