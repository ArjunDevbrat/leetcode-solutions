var arrayChange = function(nums, operations) {
    const indexMap = new Map();

    // Store each number's index
    for (let i = 0; i < nums.length; i++) {
        indexMap.set(nums[i], i);
    }

    // Apply operations
    for (const [oldValue, newValue] of operations) {
        const index = indexMap.get(oldValue);

        nums[index] = newValue;

        indexMap.delete(oldValue);
        indexMap.set(newValue, index);
    }

    return nums;
};