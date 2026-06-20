class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const answer = {};
        for (let str of strs) {
            const sorted = str.split('').sort().join('');
            if(answer[sorted] === undefined)
                answer[sorted] = []
            answer[sorted].push(str)
        }
        return Object.values(answer)

    }
}
