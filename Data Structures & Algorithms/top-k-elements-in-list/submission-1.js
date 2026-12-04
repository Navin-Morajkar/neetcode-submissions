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

        const buckets = Array(nums.length + 1)
            .fill(null)
            .map(() => []);

        for (const [num, frequency] of map) {
            buckets[frequency].push(num)
        }

        const result = []

        for(let i = nums.length; i >0; i--){
            let numbers = buckets[i]

            for(let num of numbers) {
                result.push(num)

                if(result.length === k) return result
            }
        }

        return result

        // const sortedMap = new Map([...map].sort((a, b) => b[1] - a[1]));

        // return [...sortedMap.keys()].slice(0, k);
    }
}
