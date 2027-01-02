function secondHighest(s) {
    let first = -1;
    let second = -1;

    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch >= '0' && ch <= '9') {
            const d = ch.charCodeAt(0) - 48;
            if (d > first) {
                second = first;
                first = d;
            } else if (d < first && d > second) {
                second = d;
            }
        }
    }

    return second;
}