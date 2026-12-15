/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function(land) {
    const m = land.length;
    const n = land[0].length;
    const result = [];

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (land[r][c] === 1) {
                let r2 = r;
                let c2 = c;

                while (r2 + 1 < m && land[r2 + 1][c] === 1) {
                    r2++;
                }

                while (c2 + 1 < n && land[r][c2 + 1] === 1) {
                    c2++;
                }

                // Mark the rectangle as visited
                for (let i = r; i <= r2; i++) {
                    for (let j = c; j <= c2; j++) {
                        land[i][j] = 0;
                    }
                }

                result.push([r, c, r2, c2]);
            }
        }
    }

    return result;
};

// Example runs:
console.log(findFarmland([[1, 0, 0], [0, 1, 1], [0, 1, 1]])); // [[0, 0, 0, 0], [1, 1, 2, 2]]
console.log(findFarmland([[1, 1], [1, 1]]));                 // [[0, 0, 1, 1]]
console.log(findFarmland([[0]]));                         // []