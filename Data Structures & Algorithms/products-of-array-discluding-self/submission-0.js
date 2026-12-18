class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const result = [];
        const prefixSum = [1];
        const suffixSum = new Array(nums.length).fill(1);

        for (let i = 1; i < nums.length; i++) {
            prefixSum.push(nums[i - 1] * prefixSum[i - 1]);
        }

        for (let j = nums.length - 2; j >= 0; j--) {
            suffixSum[j] = nums[j + 1] * suffixSum[j + 1];
        }

        for (let k = 0; k < nums.length; k++) {
            result.push(prefixSum[k] * suffixSum[k]);
        }

        return result;
    }
}
