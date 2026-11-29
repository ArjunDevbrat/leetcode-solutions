
var friendRequests = function(n, restrictions, requests) {
    const parent = Array.from({ length: n }, (_, i) => i);

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    const result = [];

    for (const [u, v] of requests) {
        const rootU = find(u);
        const rootV = find(v);

        // Already friends
        if (rootU === rootV) {
            result.push(true);
            continue;
        }

        let canMerge = true;

        // Check all restrictions
        for (const [x, y] of restrictions) {
            const rootX = find(x);
            const rootY = find(y);

            if (
                (rootX === rootU && rootY === rootV) ||
                (rootX === rootV && rootY === rootU)
            ) {
                canMerge = false;
                break;
            }
        }

        if (canMerge) {
            parent[rootU] = rootV;
            result.push(true);
        } else {
            result.push(false);
        }
    }

    return result;
};
