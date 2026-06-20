class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const answer = {};
        for(let num of nums) {
            answer[num] = (answer[num] || 0) + 1
        }
        const res = Object.keys(answer);
        res.sort((a, b) => answer[b] - answer[a])
        res.slice(0, k)
        res.sort((a, b) => answer[b] - answer[a])
        return res.slice(0, k)

    }
}
