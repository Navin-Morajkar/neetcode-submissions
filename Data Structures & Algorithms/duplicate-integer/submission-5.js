class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const uniqueSeen = new Set(nums);
        return uniqueSeen.size !== nums.length;
    }
}
