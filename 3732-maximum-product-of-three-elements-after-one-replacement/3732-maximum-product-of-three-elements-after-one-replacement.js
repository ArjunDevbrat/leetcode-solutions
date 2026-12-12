/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    const LIMIT = 100000; // 10^5
    const n = nums.length;
    const arr = [...nums].sort((a, b) => a - b);

    // Case 1: Product of 3 elements from original array
    const prodThreeLargest = arr[n - 1] * arr[n - 2] * arr[n - 3];
    const prodTwoSmallestOneLargest = arr[0] * arr[1] * arr[n - 1];
    let ans = Math.max(prodThreeLargest, prodTwoSmallestOneLargest);

    // Case 2: Pick 2 elements and replace a 3rd element with +LIMIT or -LIMIT
    const maxPairProd = Math.max(arr[0] * arr[1], arr[n - 1] * arr[n - 2]);
    const minPairProd = Math.min(arr[0] * arr[n - 1], arr[1] * arr[n - 1], arr[0] * arr[n - 2]);

    ans = Math.max(ans, maxPairProd * LIMIT, minPairProd * (-LIMIT));

    return ans;
};
