/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let total = 0;

    // 1. Count pyramidal plots (apex at top, expanding downward)
    const dp = Array.from({ length: m }, () => Array(n).fill(0));
    for (let r = m - 1; r >= 0; r--) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                if (r === m - 1 || c === 0 || c === n - 1) {
                    dp[r][c] = 1;
                } else {
                    dp[r][c] = 1 + Math.min(
                        dp[r + 1][c - 1],
                        dp[r + 1][c],
                        dp[r + 1][c + 1]
                    );
                }
                if (dp[r][c] > 1) {
                    total += dp[r][c] - 1;
                }
            }
        }
    }

    // 2. Count inverse pyramidal plots (apex at bottom, expanding upward)
    const invDp = Array.from({ length: m }, () => Array(n).fill(0));
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                if (r === 0 || c === 0 || c === n - 1) {
                    invDp[r][c] = 1;
                } else {
                    invDp[r][c] = 1 + Math.min(
                        invDp[r - 1][c - 1],
                        invDp[r - 1][c],
                        invDp[r - 1][c + 1]
                    );
                }
                if (invDp[r][c] > 1) {
                    total += invDp[r][c] - 1;
                }
            }
        }
    }

    return total;
};

// Example runs:
console.log(countPyramids([[0, 1, 1, 0], [1, 1, 1, 1]])); // 2
console.log(countPyramids([[1, 1, 1], [1, 1, 1]]));         // 2
console.log(countPyramids([[1, 1, 1, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 0, 0, 1]])); // 13