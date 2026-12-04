class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();

        nums.forEach((num) => {
            if (map.has(num)) {
                let count = map.get(num);
                map.set(num, count + 1);
            } else {
                map.set(num, 1);
            }
        });

        const sortedMap = new Map([...map].sort((a, b) => b[1] - a[1]));

        return [...sortedMap.keys()].slice(0, k);
    }
}
