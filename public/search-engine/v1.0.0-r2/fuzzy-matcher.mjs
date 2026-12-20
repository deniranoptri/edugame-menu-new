/**
 * MANDAI GLOBAL SEO 2.0 — PHASE 10C-R2
 * Bounded Restricted Damerau-Levenshtein Matcher with Intent-Term Protection
 */

export const MAX_FUZZY_CANDIDATE_CHECKS = 400;
export const MAX_FUZZY_MATCHES_PER_TOKEN = 8;

export const PROTECTED_EXACT_TOKENS = new Set([
  'paud', 'tk', 'sd', 'smp', 'sma', 'smk',
  'ipa', 'ips', 'ipas', 'pai', 'pjok', 'kka', 'ifp',
  'solo', 'duel', 'trio', 'squad', 'kelas', 'kls', 'grade', 'gr',
  'game', 'games', 'alat', 'bantu', 'mengajar', 'guru', 'pemain', 'player', 'players',
  'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii',
  '1v1', '2v2', 'duet', 'tubuh', 'body',
]);

export function getAllowedEditDistance(token) {
  if (typeof token !== 'string' || token.length <= 3) return 0;
  if (/^\d+$/.test(token)) return 0;
  if (PROTECTED_EXACT_TOKENS.has(token)) return 0;
  if (token.length <= 6) return 1;
  return 2;
}

export function restrictedDamerauLevenshtein(a, b, maxDist = 2) {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  const dp = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0));
  for (let i = 0; i <= la; i++) dp[i][0] = i;
  for (let j = 0; j <= lb; j++) dp[0][j] = j;

  for (let i = 1; i <= la; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist && i >= 2) {
      if (rowMin - Math.abs(la - lb) > maxDist + 1) return maxDist + 1;
    }
  }
  return dp[la][lb];
}

export function findFuzzyMatches(token, vocabByLength, budget = { checksUsed: 0 }) {
  const maxDist = getAllowedEditDistance(token);
  if (maxDist === 0 || !vocabByLength || typeof vocabByLength !== 'object') {
    return { matches: [], capped: false };
  }

  const len = token.length;
  const matches = [];
  let capped = false;
  const c0 = token[0];
  const c1 = token[1] || '';

  for (let targetLen = Math.max(4, len - maxDist); targetLen <= len + maxDist; targetLen++) {
    const bucket = vocabByLength[String(targetLen)];
    if (!Array.isArray(bucket)) continue;

    for (let i = 0; i < bucket.length; i++) {
      if (budget.checksUsed >= MAX_FUZZY_CANDIDATE_CHECKS) {
        capped = true;
        break;
      }
      const cand = bucket[i];
      if (!cand || cand === token) continue;
      if (PROTECTED_EXACT_TOKENS.has(cand) && cand.length <= 3) continue;

      const b0 = cand[0];
      const b1 = cand[1] || '';
      if (c0 !== b0 && c0 !== b1 && c1 !== b0 && (maxDist < 2 || cand[2] !== c0)) {
        continue;
      }

      budget.checksUsed += 1;
      const dist = restrictedDamerauLevenshtein(token, cand, maxDist);
      if (dist >= 1 && dist <= maxDist) {
        matches.push({ term: cand, distance: dist });
      }
    }
    if (capped) break;
  }

  matches.sort((x, y) => x.distance - y.distance || x.term.localeCompare(y.term));
  return {
    matches: matches.slice(0, MAX_FUZZY_MATCHES_PER_TOKEN),
    capped,
  };
}
