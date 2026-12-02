
var smallestStringWithSwaps = function(s, pairs) {
    let n = s.length;

    // Step 1: Initialize parent array
    let parent = Array.from({ length: n }, (_, i) => i);

    // Step 2: Find function with path compression
    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // Step 3: Union function
    function union(a, b) {
        let rootA = find(a);
        let rootB = find(b);

        if (rootA !== rootB) {
            parent[rootA] = rootB;
        }
    }

    // Step 4: Connect all given pairs
    for (let [a, b] of pairs) {
        union(a, b);
    }

    // Step 5: Group characters by component
    let groups = new Map();

    for (let i = 0; i < n; i++) {
        let root = find(i);

        if (!groups.has(root)) {
            groups.set(root, []);
        }

        groups.get(root).push(s[i]);
    }

    // Step 6: Sort characters in each group
    for (let chars of groups.values()) {
        chars.sort();
        chars.reverse();
    }

    // Step 7: Build smallest string
    let result = [];

    for (let i = 0; i < n; i++) {
        let root = find(i);
        result.push(groups.get(root).pop());
    }

    return result.join("");
};
