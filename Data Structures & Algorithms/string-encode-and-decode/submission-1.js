class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = "";
        for (const str of strs) {
            res += `${str.length}#${str}`;
        }
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = [];
        let i = 0;
        while (i < str.length) {
            const pos = str.indexOf("#", i);
            const len = parseInt(str.slice(i, pos));
            i = pos + 1;
            const s = str.slice(i, len + i);
            res.push(s);
            i += len;
        }
        return res
    }
}
