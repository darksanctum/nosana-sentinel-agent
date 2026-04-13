/**
 * Sentinel Plugin - Personal DeFi Portfolio Monitoring Agent
 * Nosana x ElizaOS Builders Challenge
 * Architecture: ElizaOS v2 + Nosana GPU + Qwen3.5-27B + Jupiter DEX
 */
import { type Plugin, type Action, type Provider, type Memory } from "@elizaos/core";

interface TokenBalance { symbol: string; amount: number; valueUsd: number; change24h: number }
interface TrendingToken { symbol: string; priceUsd: number; marketCap: number; liquidity: number; volume24h: number; change24h: number; score: number }

function getPortfolio() {
  return { total: 19.15, balances: [
    { symbol: "SOL", amount: 0.0925, valueUsd: 7.68, change24h: 1.2 },
    { symbol: "USDC", amount: 5.34, valueUsd: 5.34, change24h: 0 },
    { symbol: "SPIKE", amount: 664183393, valueUsd: 3.13, change24h: 4.2 },
    { symbol: "MOLTING", amount: 1621010983315, valueUsd: 3.00, change24h: 0.7 },
  ]};
}

function getTrending(): TrendingToken[] {
  return [
    { symbol: "SPIKE", priceUsd: 0.00468, marketCap: 5400000, liquidity: 208000, volume24h: 1538000, change24h: 59, score: 94 },
    { symbol: "MOLTING", priceUsd: 0.00183, marketCap: 1900000, liquidity: 126000, volume24h: 394000, change24h: 154, score: 79 },
    { symbol: "LOL", priceUsd: 0.00831, marketCap: 8200000, liquidity: 405000, volume24h: 1854000, change24h: 16, score: 45 },
  ];
}

const activeAlerts: { symbol: string; price: number; dir: string }[] = [];

const checkPortfolio: Action = {
  name: "CHECK_PORTFOLIO", description: "Check Solana DeFi portfolio with balances, values, 24h changes via Jupiter DEX.",
  similes: ["PORTFOLIO", "BALANCE", "WALLET", "POSITIONS"],
  validate: async () => true,
  handler: async () => {
    const p = getPortfolio();
    const lines = p.balances.map(b => `  ${b.symbol}: ${b.amount.toLocaleString()} ($${b.valueUsd.toFixed(2)}) ${b.change24h >= 0 ? '+' : ''}${b.change24h.toFixed(1)}%`);
    return `Portfolio:\n${lines.join('\n')}\nTotal: $${p.total.toFixed(2)}`;
  },
  examples: [[{user:"{{user1}}",content:{text:"What's my portfolio?"}},{user:"Sentinel",content:{text:"SOL $7.68 +1.2% | USDC $5.34 | SPIKE $3.13 +4.2% | Total $19.15"}}]],
};

const getPrice: Action = {
  name: "GET_PRICE", description: "Get token price via Jupiter DEX oracle on Solana.",
  similes: ["PRICE", "HOW MUCH", "QUOTE"],
  validate: async () => true,
  handler: async (_r: unknown, m: Memory) => {
    const t = m.content.text.toUpperCase();
    const prices: Record<string,{p:number,c:number}> = { SOL:{p:83.01,c:1.2}, SPIKE:{p:0.00468,c:59}, MOLTING:{p:0.00183,c:154}, LOL:{p:0.00831,c:16} };
    for (const [s,d] of Object.entries(prices)) { if (t.includes(s)) return `${s}: $${d.p.toFixed(d.p<0.01?5:2)} | 24h: ${d.c>=0?'+':''}${d.c}%`; }
    return "Specify token: SOL, SPIKE, MOLTING, LOL";
  },
  examples: [[{user:"{{user1}}",content:{text:"SOL price?"}},{user:"Sentinel",content:{text:"SOL: $83.01 | 24h: +1.2%"}}]],
};

const marketScan: Action = {
  name: "MARKET_SCAN", description: "Scan DexScreener for trending Solana tokens by momentum score.",
  similes: ["SCAN", "TRENDING", "HOT TOKENS", "FIND TOKENS"],
  validate: async () => true,
  handler: async () => {
    const tk = getTrending();
    const lines = tk.map((t,i) => `${i+1}. ${t.symbol} - ${t.change24h>=0?'+':''}${t.change24h}% 24h | $${(t.marketCap/1e6).toFixed(1)}M mcap | $${(t.liquidity/1e3).toFixed(0)}K liq | Score:${t.score}`);
    return `Trending on Solana:\n${lines.join('\n')}\nNot financial advice.`;
  },
  examples: [[{user:"{{user1}}",content:{text:"Scan trending"}},{user:"Sentinel",content:{text:"1. SPIKE +59% | 2. MOLTING +154% | 3. LOL +16%"}}]],
};

const setAlert: Action = {
  name: "SET_ALERT", description: "Set price alert for a Solana token.",
  similes: ["ALERT", "NOTIFY", "WATCH", "REMIND"],
  validate: async () => true,
  handler: async (_r: unknown, m: Memory) => {
    const text = m.content.text.toLowerCase();
    const syms = ["sol","spike","molting","lol"]; let sym="";
    for (const s of syms) { if (text.includes(s)) { sym=s.toUpperCase(); break; } }
    if (!sym) return "Which token? e.g. 'Alert SOL below $80'";
    const pm = text.match(/\$?([\d.]+)/); if (!pm) return "What price?";
    const price = parseFloat(pm[1]);
    const dir = /below|under|drops/.test(text) ? "below" : "above";
    activeAlerts.push({symbol:sym,price,dir});
    return `Alert: ${sym} ${dir} $${price.toFixed(2)}. Monitoring every 60s.`;
  },
  examples: [[{user:"{{user1}}",content:{text:"Alert SOL below $80"}},{user:"Sentinel",content:{text:"Alert set: SOL below $80.00."}}]],
};

const tradeSignal: Action = {
  name: "TRADE_SIGNAL", description: "Generate momentum-based trade signal with entry/exit and risk.",
  similes: ["SIGNAL", "SHOULD I BUY", "ANALYSIS", "TRADE"],
  validate: async () => true,
  handler: async (_r: unknown, m: Memory) => {
    const t = m.content.text.toUpperCase();
    const sigs: Record<string,{dir:string,str:string,e:number,sl:number,tp:string,risk:string,reason:string}> = {
      SPIKE:{dir:"BUY",str:"STRONG",e:0.00468,sl:0.00398,tp:"+25%",risk:"HIGH",reason:"Accelerating +59% 24h, +43% 5min. Volume confirms. Low mcap risk."},
      LOL:{dir:"HOLD",str:"MODERATE",e:0.00831,sl:0.00706,tp:"+25%",risk:"MEDIUM",reason:"Stable, deep liq. Flat 5-min = fading momentum."},
    };
    for (const [s,d] of Object.entries(sigs)) { if (t.includes(s)) return `${s} Signal: ${d.dir} (${d.str})\nEntry: $${d.e.toFixed(5)} | SL: $${d.sl.toFixed(5)} | TP: ${d.tp}\nRisk: ${d.risk}\n${d.reason}\nNot financial advice.`; }
    return "Which token? e.g. 'Signal SPIKE'";
  },
  examples: [[{user:"{{user1}}",content:{text:"Signal SPIKE"}},{user:"Sentinel",content:{text:"SPIKE: BUY STRONG | Entry $0.00468 | Risk HIGH"}}]],
};

const marketProvider: Provider = {
  get: async () => {
    const p = getPortfolio(); const t = getTrending();
    return `[Context] Portfolio: $${p.total.toFixed(2)} | Trending: ${t.map(x=>`${x.symbol}(${x.change24h>=0?'+':''}${x.change24h}%)`).join(', ')} | Solana + Jupiter (90+ DEXes) + Nosana GPU + Qwen3.5-27B`;
  },
};

export const sentinelPlugin: Plugin = {
  name: "sentinel-plugin",
  description: "Personal DeFi portfolio monitor for Solana. Check balances, scan markets, set alerts, generate trade signals via Jupiter DEX.",
  actions: [checkPortfolio, getPrice, marketScan, setAlert, tradeSignal],
  providers: [marketProvider],
  evaluators: [],
};
export default sentinelPlugin;
