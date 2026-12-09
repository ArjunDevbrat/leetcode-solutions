var matchReplacement = function(s, sub, mappings) {
    const map = new Map();

    for (const [oldChar, newChar] of mappings) {
        if (!map.has(oldChar)) {
            map.set(oldChar, new Set());
        }
        map.get(oldChar).add(newChar);
    }

    const n = s.length;
    const m = sub.length;

    for (let i = 0; i <= n - m; i++) {
        let j = 0;

        for (; j < m; j++) {
            if (s[i + j] === sub[j]) continue;

            if (!map.has(sub[j]) || !map.get(sub[j]).has(s[i + j])) {
                break;
            }
        }

        if (j === m) return true;
    }

    return false;
};
