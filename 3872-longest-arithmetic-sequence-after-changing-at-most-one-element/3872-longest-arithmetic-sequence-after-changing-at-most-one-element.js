var longestArithmetic = function(nums) {
  const n = nums.length;
  if (n <= 2) return n;

  const left = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    if (i >= 2 && nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
      left[i] = left[i - 1] + 1;
    } else {
      left[i] = 2;
    }
  }

  const right = new Array(n).fill(1);
  for (let i = n - 2; i >= 0; i--) {
    if (i + 2 < n && nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1]) {
      right[i] = right[i + 1] + 1;
    } else {
      right[i] = 2;
    }
  }

  let ans = Math.max(...left);

  for (let i = 0; i < n; i++) {
    if (i > 0) ans = Math.max(ans, left[i - 1] + 1);
    if (i + 1 < n) ans = Math.max(ans, right[i + 1] + 1);
  }

  for (let i = 1; i < n - 1; i++) {
    const diff = nums[i + 1] - nums[i - 1];
    if (diff % 2 !== 0) continue;

    const d = diff / 2;
    let leftLen = 1;
    if (i - 2 >= 0 && nums[i - 1] - nums[i - 2] === d) {
      leftLen = left[i - 1];
    }

    let rightLen = 1;
    if (i + 2 < n && nums[i + 2] - nums[i + 1] === d) {
      rightLen = right[i + 1];
    }

    ans = Math.max(ans, leftLen + 1 + rightLen);
  }

  return Math.min(ans, n);
};