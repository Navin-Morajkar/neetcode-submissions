class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        const result = [];

        strs.forEach((str) => {
            result.push(str.length.toString(), "#", str);
        });

        return result.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const result = [];
        let i = 0;

        while (i < str.length) {
            let j = i;

            while (str[j] !== "#") {
                j++;
            }

            let length = parseInt(str.substring(i, j));

            i = j + 1;
            j = i + length;
            result.push(str.substring(i, j));

            i = j
        }

        return result;
    }
}
