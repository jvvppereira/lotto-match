# Lotto Match

SPA para conferir apostas da Mega Sena da Virada. O usuário insere uma ou mais cartelas (mínimo 6 números cada) e os 6 números sorteados; os acertos são destacados automaticamente em cada cartela.

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Deploy: Vercel

## Rodando localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

## Build para produção

```bash
npm run build
```

O resultado fica em `dist/`.

## Deploy na Vercel

1. Conecte este repositório à Vercel.
2. O `vercel.json` já está configurado com o comando de build (`npm run build`) e pasta de saída (`dist`).
3. Faça o deploy — o fallback de SPA está configurado para servir `index.html` em todas as rotas.

## Funcionalidades
- Adicionar 1 ou mais cartelas (mínimo 6 números, máximo 15 por cartela)
- Números entre 1 e 60, sem repetição dentro de cada cartela
- Preencher os 6 números sorteados
- Destaque automático dos números acertados em verde
- Classificação: Sena (6), Quina (5), Quadra (4)
- Limpar sorteio ou todas as apostas
