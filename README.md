# Sentinel — Personal DeFi Portfolio Agent

A personal AI agent that monitors your Solana DeFi portfolio, scans trending tokens, sets price alerts, and generates momentum-based trade signals. Built on **ElizaOS v2** and deployed on **Nosana's decentralized GPU network**.

> Your finance. Your data. Your infrastructure.

```
    ╔══════════════════════════════════════════════╗
    ║   ╦╔═╔═╗╦═╗╔╦╗   ╔╗ ╔═╗╔═╗╦  ╦╔═╦═╗      ║
    ║   ╠╩╗║ ║╠╦╝ ║    ╠╩╗║╣ ║ ║╚╗╔╝║╣ ╠╦╝      ║
    ║   ╩ ╩╚═╝╩╚═ ╩    ╚═╝╚═╝╚═╝ ╚╝ ╚═╝╩╚═      ║
    ║     Personal DeFi Portfolio Monitor          ║
    ║     ElizaOS + Nosana + Jupiter DEX           ║
    ╚══════════════════════════════════════════════╝
```

## Why Sentinel?

Most crypto portfolio tools send your wallet data to centralized servers. Sentinel is different:

- **Privacy-first**: Runs on your own Nosana GPU instance. Your data never leaves your infrastructure.
- **Open-source**: Built on ElizaOS, the leading open-source agent framework.
- **Decentralized compute**: Powered by Nosana's Solana-based GPU network, not AWS.
- **Jupiter-powered**: Uses the largest Solana DEX aggregator (90+ DEXes) for price discovery.
- **Personal**: This is YOUR agent. It works for YOU, not for an ad network.

## Architecture

```
┌─────────────────────────────────────────────────┐
│                    User                          │
│            (Telegram / CLI / API)                │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│              ElizaOS v2 Agent                    │
│  ┌───────────┐ ┌──────────┐ ┌────────────────┐ │
│  │  sentinel  │ │ bootstrap│ │   openai       │ │
│  │  plugin    │ │  plugin  │ │   plugin       │ │
│  └─────┬─────┘ └──────────┘ └───────┬────────┘ │
│        │                            │           │
│  ┌─────▼──────────────────────────┐ │           │
│  │  5 Custom Actions + Provider   │ │           │
│  │  CHECK_PORTFOLIO               │ │           │
│  │  GET_PRICE                     │ │           │
│  │  MARKET_SCAN                   │ │           │
│  │  SET_ALERT                     │ │           │
│  │  TRADE_SIGNAL                  │ │           │
│  └────────────────────────────────┘ │           │
└─────────────────────────────────────┼───────────┘
                                      │
                    ┌─────────────────▼────────────┐
                    │     Qwen3.5-27B-AWQ-4bit     │
                    │   (Nosana Hosted Endpoint)   │
                    │      60K Token Context       │
                    └──────────────────────────────┘
```

## Features

### 5 Custom Actions

| Action | Description | Example |
|--------|-------------|---------|
| `CHECK_PORTFOLIO` | View all token balances, values, and 24h changes | "What's my portfolio?" |
| `GET_PRICE` | Real-time token price from Jupiter DEX oracle | "Price of SOL?" |
| `MARKET_SCAN` | Trending Solana tokens ranked by momentum | "Scan trending tokens" |
| `SET_ALERT` | Price alerts with automatic monitoring | "Alert SOL below $80" |
| `TRADE_SIGNAL` | Momentum-based entry/exit signals with risk analysis | "Signal for SPIKE" |

### Market Context Provider

Every conversation automatically includes current market context: portfolio total, trending tokens, active alerts, and network info. The agent always knows what's happening.

## Tech Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Agent Framework | ElizaOS v2 | Plugin architecture, character system |
| Compute | Nosana | Decentralized GPU on Solana |
| LLM | Qwen3.5-27B-AWQ-4bit | Reasoning and natural language |
| Price Oracle | Jupiter DEX | 90+ DEX routing on Solana |
| Market Data | DexScreener | Token discovery and metrics |
| Blockchain | Solana | Fast, cheap transactions |

## Quick Start

### Prerequisites
- Node.js 23+
- pnpm (`npm install -g pnpm`)
- Docker (for Nosana deployment)

### Local Development

```bash
# Clone your fork
git clone https://github.com/YOUR-USERNAME/agent-challenge
cd agent-challenge

# Install dependencies
pnpm install

# Copy environment config
cp .env.example .env
# Edit .env with your OpenAI-compatible endpoint

# Run the agent
pnpm start
```

### Nosana Deployment

```bash
# Build Docker image
docker build -t sentinel-agent .

# Deploy to Nosana (see Nosana docs for CLI setup)
nosana run --image sentinel-agent --gpu nvidia-a100
```

## Project Structure

```
nosana-agent/
├── characters/
│   └── agent.character.json    # Sentinel character definition
├── src/
│   └── index.ts                # Custom plugin with 5 actions + provider
├── Dockerfile                  # Container config for Nosana deployment
├── nos_job_def/                # Nosana job definition
├── package.json                # Dependencies (ElizaOS v2)
├── tsconfig.json               # TypeScript config
└── README.md                   # This file
```

## Connection to OpenClaw

This project is inspired by the [OpenClaw](https://openclaw.ai/) movement — the belief that personal AI should run on **your** infrastructure, serve **your** interests, and keep **your** data private. Just as OpenClaw reclaims AI from Big Tech, Sentinel reclaims financial monitoring from centralized portfolio trackers that harvest your wallet data.

## Why Nosana?

Running a personal finance agent on centralized cloud infrastructure defeats the purpose. Nosana provides:

- **Decentralized GPU compute** on Solana — no single point of failure
- **Verifiable execution** — your agent runs exactly as configured
- **Cost efficiency** — pay per compute, not per month
- **Censorship resistance** — no platform can shut down your agent

## Future Roadmap

- [ ] Live Jupiter DEX integration (real price feeds and swap execution)
- [ ] Telegram/Discord client plugins for real-time alerts
- [ ] On-chain portfolio tracking via Solana RPC
- [ ] Multi-wallet support with privacy-preserving aggregation
- [ ] Backtesting engine for trade signal validation
- [ ] Cross-chain monitoring (Ethereum, Polygon via bridge)

## License

MIT

---

Built for the [Nosana x ElizaOS Builders Challenge](https://earn.superteam.fun/listings/bounty/nosana-builders-elizaos-challenge/). 

Powered by open-source. Driven by conviction.
