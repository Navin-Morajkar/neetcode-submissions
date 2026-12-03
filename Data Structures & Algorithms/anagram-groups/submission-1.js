class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();

        strs.forEach((str) => {
            const arr = new Array(26).fill(0)

            for(let char of str){
                const index = char.charCodeAt() - "a".charCodeAt();
                arr[index]++
            }

            const key = arr.toString();

            if (map.has(key)) {
                map.get(key).push(str)
            } else {
                map.set(key, [str]);
            }
        });

        return [...map.values()];

        // strs.forEach((str) => {
        //     const key = str.split("").sort().join("");

        //     if (map.has(key)) {
        //         map.get(key).push(str)
        //     } else {
        //         map.set(key, [str]);
        //     }
        // });

        // return [...map.values()];
    }
}
