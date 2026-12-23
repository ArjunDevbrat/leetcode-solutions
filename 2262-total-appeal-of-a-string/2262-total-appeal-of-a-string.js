function appealSum(s) {
    const lastPos = new Array(26).fill(-1);
    let curr = 0;
    let total = 0;

    for (let i = 0; i < s.length; i++) {
        const idx = s.charCodeAt(i) - 97;
        curr += i - lastPos[idx];
        lastPos[idx] = i;
        total += curr;
    }

    return total;
}