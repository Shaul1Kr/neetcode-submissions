class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums);
        let maxLength = 0;
        for (let num of set) {
            if (!set.has(num - 1)) {
                let length = 1;
                let next = num + 1;
                while (set.has(next)) {
                    length++;
                    next++;
                }
                if(maxLength< length) {
                    maxLength = length;
                }
            }
        }
        return maxLength;
    }
}
