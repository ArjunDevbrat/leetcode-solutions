
var sortItems = function(n, m, group, beforeItems) {
    // Assign a unique group to every ungrouped item
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = m++;
        }
    }

    const itemGraph = Array.from({ length: n }, () => []);
    const groupGraph = Array.from({ length: m }, () => []);

    const itemIndegree = new Array(n).fill(0);
    const groupIndegree = new Array(m).fill(0);

    // Build item and group dependency graphs
    for (let i = 0; i < n; i++) {
        for (const prev of beforeItems[i]) {
            itemGraph[prev].push(i);
            itemIndegree[i]++;

            if (group[prev] !== group[i]) {
                groupGraph[group[prev]].push(group[i]);
                groupIndegree[group[i]]++;
            }
        }
    }

    // Topological sort
    function topoSort(graph, indegree) {
        const queue = [];

        for (let i = 0; i < indegree.length; i++) {
            if (indegree[i] === 0) {
                queue.push(i);
            }
        }

        const order = [];
        let head = 0;

        while (head < queue.length) {
            const node = queue[head++];
            order.push(node);

            for (const next of graph[node]) {
                indegree[next]--;

                if (indegree[next] === 0) {
                    queue.push(next);
                }
            }
        }

        return order.length === graph.length ? order : [];
    }

    const itemOrder = topoSort(itemGraph, itemIndegree);
    const groupOrder = topoSort(groupGraph, groupIndegree);

    if (itemOrder.length !== n || groupOrder.length !== m) {
        return [];
    }

    // Group items according to their topological order
    const groupedItems = Array.from({ length: m }, () => []);

    for (const item of itemOrder) {
        groupedItems[group[item]].push(item);
    }

    // Combine groups in topological order
    const result = [];

    for (const g of groupOrder) {
        result.push(...groupedItems[g]);
    }

    return result;
};
