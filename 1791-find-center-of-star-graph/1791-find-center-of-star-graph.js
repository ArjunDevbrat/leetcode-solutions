function findCenter(edges) {
    const [u, v] = edges[0];
    if (edges[1][0] === u || edges[1][1] === u) {
        return u;
    }
    return v;
}