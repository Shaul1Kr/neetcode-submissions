class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const answer = new Array(nums.length);
        answer[0] = 1;
        for (let i = 1; i < nums.length; i++) {
            answer[i] = answer[i - 1] * nums[i - 1];
        }
        let suffix = 1;
        for (let i = nums.length - 1; 0 <= i; i--) {
           answer[i] = answer[i] * suffix
            suffix = suffix * nums[i]

        }
        return answer
    }
}
