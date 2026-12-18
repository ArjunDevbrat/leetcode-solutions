function minimumCost(nums, cost, k) {
  const n = nums.length;
  const prefNum = new Array(n + 1).fill(0);
  const prefCost = new Array(n + 1).fill(0);

  for (let i = 0; i < n; i++) {
    prefNum[i + 1] = prefNum[i] + nums[i];
    prefCost[i + 1] = prefCost[i] + cost[i];
  }

  const INF = Number.MAX_SAFE_INTEGER;
  let prevDp = new Array(n + 1).fill(INF);
  prevDp[0] = 0;

  let ans = INF;

  const bad = (m1, b1, m2, b2, m3, b3) => {
    const lhs = BigInt(b2 - b1) * BigInt(m2 - m3);
    const rhs = BigInt(b3 - b2) * BigInt(m1 - m2);
    return lhs >= rhs;
  };

  for (let j = 1; j <= n; j++) {
    const curDp = new Array(n + 1).fill(INF);
    const dqM = [];
    const dqB = [];
    let head = 0;

    for (let i = 1; i <= n; i++) {
      const l = i - 1;
      if (prevDp[l] !== INF) {
        const m = -prefCost[l];
        const b = prevDp[l];
        while (dqM.length - head >= 2) {
          const len = dqM.length;
          if (bad(dqM[len - 2], dqB[len - 2], dqM[len - 1], dqB[len - 1], m, b)) {
            dqM.pop();
            dqB.pop();
          } else {
            break;
          }
        }
        dqM.push(m);
        dqB.push(b);
      }

      if (head < dqM.length) {
        const x = prefNum[i] + k * j;
        while (dqM.length - head >= 2) {
          const y0 = dqM[head] * x + dqB[head];
          const y1 = dqM[head + 1] * x + dqB[head + 1];
          if (y1 <= y0) {
            head++;
          } else {
            break;
          }
        }
        const bestHull = dqM[head] * x + dqB[head];
        curDp[i] = x * prefCost[i] + bestHull;
      }
    }

    if (curDp[n] < ans) {
      ans = curDp[n];
    }
    prevDp = curDp;
  }

  return ans;
}