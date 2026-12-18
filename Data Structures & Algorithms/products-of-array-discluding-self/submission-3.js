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

        for (let j = nums.length - 2; j >= 0; j--) {
            let temp = nums[j + 1] * suffix;
            result[j] *= temp
            suffix = temp
        }

        return result;
    }
}
