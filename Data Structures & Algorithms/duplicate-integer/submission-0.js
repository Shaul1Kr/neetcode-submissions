class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        for(let i = 0; i < nums.length - 1; i++)
        {
            let dup = nums[i]
            for(let j = 1;j < nums.length - 1; j++) {
                if(dup === nums[j]) return true;
            }
        }
        return false
    }
}
