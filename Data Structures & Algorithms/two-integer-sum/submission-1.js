class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const dic = {};
        for (let i = 0; i < nums.length; i++){
            let complement = target - nums[i];
            if(dic[complement] !== undefined){
                return [dic[complement],i]
            }
            dic[nums[i]] = i
        }
    }
}
