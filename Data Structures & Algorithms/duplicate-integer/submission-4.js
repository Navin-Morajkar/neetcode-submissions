class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const uniqueSeen = new Set(nums);

        const hasDuplicates = uniqueSeen.size !== nums.length;

        return hasDuplicates;
    }
}
