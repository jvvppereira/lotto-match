import { BetCard } from './BetCard';

interface BetListProps {
  bets: { id: string; numbers: number[] }[];
  drawNumbers: number[];
  onAddBet: () => void;
  onAddNumber: (betId: string, number: number) => void;
  onRemoveBet: (betId: string) => void;
}

export function BetList({
  bets,
  drawNumbers,
  onAddBet,
  onAddNumber,
  onRemoveBet,
}: BetListProps) {
  return (
    <section className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Suas apostas</h2>
        <button
          type="button"
          onClick={onAddBet}
          className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors"
        >
          + Nova cartela
        </button>
      </div>

      {bets.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          Nenhuma cartela adicionada ainda. Clique em "Nova cartela" para começar.
        </div>
      ) : (
        <div className="grid gap-4">
          {bets.map((bet) => (
            <BetCard
              key={bet.id}
              id={bet.id}
              numbers={bet.numbers}
              drawNumbers={drawNumbers}
              onAddNumber={onAddNumber}
              onRemoveBet={onRemoveBet}
            />
          ))}
        </div>
      )}
    </section>
  );
}
