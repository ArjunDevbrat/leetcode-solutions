function possiblyEquals(s1, s2) {
  const m = s1.length;
  const n = s2.length;
  const memo = new Map();

  const isDigit = (ch) => ch >= "0" && ch <= "9";

  function dfs(i, j, diff) {
    if (i === m && j === n) return diff === 0;

    const key = `${i},${j},${diff}`;
    if (memo.has(key)) return memo.get(key);

    let res = false;

    if (i < m && isDigit(s1[i])) {
      let num = 0;
      for (let k = i; k < m && k < i + 3 && isDigit(s1[k]); k++) {
        num = num * 10 + (s1[k].charCodeAt(0) - 48);
        if (dfs(k + 1, j, diff + num)) {
          res = true;
          break;
        }
      }
    } else if (j < n && isDigit(s2[j])) {
      let num = 0;
      for (let k = j; k < n && k < j + 3 && isDigit(s2[k]); k++) {
        num = num * 10 + (s2[k].charCodeAt(0) - 48);
        if (dfs(i, k + 1, diff - num)) {
          res = true;
          break;
        }
      }
    } else if (diff === 0) {
      if (i < m && j < n && s1[i] === s2[j]) {
        res = dfs(i + 1, j + 1, 0);
      }
    } else if (diff > 0) {
      if (j < n && dfs(i, j + 1, diff - 1)) {
        res = true;
      }
    } else {
      if (i < m && dfs(i + 1, j, diff + 1)) {
        res = true;
      }
    }

    memo.set(key, res);
    return res;
  }

  return dfs(0, 0, 0);
}