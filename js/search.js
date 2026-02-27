/**
 * Client-side search engine for the gallery
 */
import { FAMILIES } from './config.js';

export class SearchEngine {
  constructor() {
    this.index = this.buildIndex();
  }

  buildIndex() {
    const entries = [];
    FAMILIES.forEach(family => {
      // Index family name and keywords
      const tokens = [
        family.name.toLowerCase(),
        family.symbol.toLowerCase(),
        family.description.toLowerCase(),
        ...family.keywords.map(k => k.toLowerCase()),
        ...family.examples.map(e => e.toLowerCase())
      ];
      entries.push({ family, tokens: tokens.join(' ') });
    });
    return entries;
  }

  search(query) {
    if (!query || query.trim() === '') return FAMILIES;

    const terms = query.toLowerCase().trim().split(/\s+/);
    const scored = this.index.map(entry => {
      let score = 0;
      for (const term of terms) {
        // Exact match in tokens
        if (entry.tokens.includes(term)) {
          score += 10;
        }
        // Partial match
        else if (entry.tokens.split(' ').some(t => t.startsWith(term))) {
          score += 5;
        }
        // Fuzzy match
        else {
          const best = this.bestFuzzyMatch(term, entry.tokens.split(' '));
          if (best > 0.6) score += best * 3;
        }

        // Exact match in name
        if (entry.family.name.toLowerCase().includes(term)) score += 15;
        // Exact match in symbol
        if (entry.family.symbol.toLowerCase().includes(term)) score += 20;
        // Exact match in examples
        if (entry.family.examples.some(e => e.toLowerCase().includes(term))) score += 12;
      }
      return { family: entry.family, score };
    });

    return scored
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(s => s.family);
  }

  bestFuzzyMatch(query, tokens) {
    let best = 0;
    for (const token of tokens) {
      const sim = this.similarity(query, token);
      if (sim > best) best = sim;
    }
    return best;
  }

  // Simple Levenshtein-based similarity
  similarity(a, b) {
    if (a === b) return 1;
    const maxLen = Math.max(a.length, b.length);
    if (maxLen === 0) return 1;
    const dist = this.levenshtein(a, b);
    return 1 - dist / maxLen;
  }

  levenshtein(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, (_, i) => {
      const row = new Array(n + 1);
      row[0] = i;
      return row;
    });
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }
}
