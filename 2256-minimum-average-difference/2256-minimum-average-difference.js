
var minimumAverageDifference = function(nums) {
    const n = nums.length;

    let totalSum = 0;

    for (const num of nums) {
        totalSum += num;
    }

    let leftSum = 0;
    let minDiff = Infinity;
    let answer = 0;

    for (let i = 0; i < n; i++) {
        leftSum += nums[i];

        const leftAvg = Math.floor(leftSum / (i + 1));

        const rightCount = n - i - 1;

        const rightAvg = rightCount === 0
            ? 0
            : Math.floor((totalSum - leftSum) / rightCount);

        const diff = Math.abs(leftAvg - rightAvg);

        if (diff < minDiff) {
            minDiff = diff;
            answer = i;
        }
    }

    return answer;
};
