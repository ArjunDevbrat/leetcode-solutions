function subArrayRanges(nums) {
  const n = nums.length;
  const stack = [];
  let sumMax = 0;
  let sumMin = 0;

  for (let i = 0; i <= n; i++) {
    while (stack.length && (i === n || nums[stack[stack.length - 1]] <= nums[i])) {
      const mid = stack.pop();
      const left = stack.length ? mid - stack[stack.length - 1] : mid + 1;
      const right = i - mid;
      sumMax += nums[mid] * left * right;
    }
    stack.push(i);
  }

  stack.length = 0;

  for (let i = 0; i <= n; i++) {
    while (stack.length && (i === n || nums[stack[stack.length - 1]] >= nums[i])) {
      const mid = stack.pop();
      const left = stack.length ? mid - stack[stack.length - 1] : mid + 1;
      const right = i - mid;
      sumMin += nums[mid] * left * right;
    }
    stack.push(i);
  }

  return sumMax - sumMin;
}