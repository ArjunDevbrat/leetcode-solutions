function minLights(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        const v = lights[i];
        if (v > 0) {
            const left = Math.max(0, i - v);
            const right = Math.min(n - 1, i + v);
            diff[left] += 1;
            diff[right + 1] -= 1;
        }
    }

    const lit = new Array(n).fill(false);
    let cur = 0;
    for (let i = 0; i < n; i++) {
        cur += diff[i];
        if (cur > 0) lit[i] = true;
    }

    let added = 0;
    let i = 0;
    while (i < n) {
        if (lit[i]) {
            i++;
            continue;
        }
        added++;
        const pos = Math.min(n - 1, i + 1);
        i = pos + 2;
    }

    return added;
}