/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    const m = s.length;
    const n = t.length;

    // prefMaxIdx[i]: earliest index in t to match s[0..i], or -1 if impossible
    const prefMaxIdx = new Array(m).fill(-1);
    let tIdx = 0;
    for (let i = 0; i < m; i++) {
        while (tIdx < n && t[tIdx] !== s[i]) {
            tIdx++;
        }
        if (tIdx < n) {
            prefMaxIdx[i] = tIdx;
            tIdx++;
        } else {
            break;
        }
    }

    // Already a subsequence with 0 replacements
    if (prefMaxIdx[m - 1] !== -1) {
        return true;
    }

    // suffMinIdx[i]: latest index in t to match s[i..m-1], or -1 if impossible
    const suffMinIdx = new Array(m).fill(-1);
    tIdx = n - 1;
    for (let i = m - 1; i >= 0; i--) {
        while (tIdx >= 0 && t[tIdx] !== s[i]) {
            tIdx--;
        }
        if (tIdx >= 0) {
            suffMinIdx[i] = tIdx;
            tIdx--;
        } else {
            break;
        }
    }

    // Try replacing at most one character at index i in s
    for (let i = 0; i < m; i++) {
        // Check if s[0..i-1] can be matched in t
        const leftOk = i === 0 || prefMaxIdx[i - 1] !== -1;
        // Check if s[i+1..m-1] can be matched in t
        const rightOk = i === m - 1 || suffMinIdx[i + 1] !== -1;

        if (!leftOk || !rightOk) {
            continue;
        }

        const leftEnd = i === 0 ? -1 : prefMaxIdx[i - 1];
        const rightStart = i === m - 1 ? n : suffMinIdx[i + 1];

        // Since s[i] is replaced by some character matching t[k],
        // we need at least one index k in t strictly between leftEnd and rightStart
        if (leftEnd + 1 < rightStart) {
            return true;
        }
    }

    return false;
};