class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const result = new Array(nums.length).fill(1);

        // Get Prefix in result[]
        for (let i = 1; i < nums.length; i++) {
            result[i] = (nums[i - 1] * result[i - 1]);
        }

        let suffix = 1

        for (let j = nums.length - 1; j >= 0; j--) {
            result[j] *= suffix
            suffix *= nums[j]
        }

        return result;
    }
}