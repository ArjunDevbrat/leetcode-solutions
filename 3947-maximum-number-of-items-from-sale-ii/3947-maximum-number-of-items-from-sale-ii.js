var maximumSaleItems = function(items, budget) {
    const n = items.length;

    // Count occurrences of each factor
    const freq = new Array(n + 1).fill(0);

    let minPrice = Infinity;

    for (const [factor, price] of items) {
        freq[factor]++;
        minPrice = Math.min(minPrice, price);
    }

    // Calculate free-copy limit for each factor
    const gain = new Array(n + 1).fill(0);

    for (let f = 1; f <= n; f++) {
        let count = 0;

        for (let j = f; j <= n; j += f) {
            count += freq[j];
        }

        gain[f] = count - 1;
    }

    // Cheapest boosted purchases first
    items.sort((a, b) => a[1] - b[1]);

    let ans = 0;

    for (const [factor, price] of items) {
        // A boosted purchase must be cheaper than
        // buying two copies of the cheapest item.
        if (price >= 2 * minPrice) break;

        const canBuy = Math.min(
            gain[factor],
            Math.floor(budget / price)
        );

        ans += canBuy * 2;
        budget -= canBuy * price;
    }

    // Spend remaining budget on cheapest items
    ans += Math.floor(budget / minPrice);

    return ans;
};
