/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
    const n = nums.length;
    if (n <= 2) return n;

    const left = new Array(n).fill(1);
    const right = new Array(n).fill(1);

    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }

    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    // Best length with 0 replacements (extending one end of a segment by 1)
    let ans = Math.min(n, Math.max(...left) + 1);

    for (let i = 0; i < n; i++) {
        const l = i > 0 ? left[i - 1] : 0;
        const r = i < n - 1 ? right[i + 1] : 0;

        if (i > 0 && i < n - 1 && nums[i - 1] <= nums[i + 1]) {
            ans = Math.max(ans, l + 1 + r);
        } else {
            ans = Math.max(ans, Math.max(l, r) + 1);
        }
    }

    return ans;
};

console.log(longestSubarray([1, 2, 3, 1, 2])); // 4
console.log(longestSubarray([2, 2, 2, 2, 2])); // 5