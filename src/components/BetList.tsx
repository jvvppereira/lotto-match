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
    <section className="board flex-1 overflow-y-auto p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Suas apostas</h2>
            <p className="text-xs text-gray-500 mt-1">
              Preencha os 6 números de cada cartela e confira os acertos no
              sorteio.
            </p>
          </div>
          <button
            type="button"
            onClick={onAddBet}
            aria-label="Nova cartela"
            className="flex items-center gap-2 bg-accent text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-sm hover:bg-accent-hover transition-colors active:scale-95"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            + Nova cartela
          </button>
        </div>

        {bets.length === 0 ? (
          <div className="text-center py-20">
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 border border-gray-200 mb-4"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">
              Nenhuma cartela adicionada ainda. Clique em <b>Nova cartela</b>
              para começar.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
      </div>
    </section>
  );
}
