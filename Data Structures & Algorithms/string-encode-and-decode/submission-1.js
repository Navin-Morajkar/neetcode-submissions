class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let encodedString = "";

        strs.forEach((str) => {
            let len = str.length;

            encodedString += len.toString().length.toString()            

            encodedString += len.toString();

            encodedString += str;
        });

        return encodedString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const arr = [];
        let lengthOfLength = null;
        let length = null;
        let i = 0;

        while (i <= str.length) {
            if (lengthOfLength === null) {
                lengthOfLength = Number(str[i]);
                i+=1
                continue;
            }

            if (lengthOfLength !== null && length === null) {
                length = Number(str.slice(i, i + lengthOfLength));
                i += lengthOfLength
                continue;
            }

            const string = str.slice(i, i + length);
            arr.push(string);
            i += length;
            lengthOfLength = null;
            length = null;
        }

        return arr;
    }
}
