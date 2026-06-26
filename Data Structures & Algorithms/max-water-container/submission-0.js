class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxCapacity = 0;
        let left = 0;
        let right = heights.length - 1;

        while (left < right) {
            const currentArea = Math.min(heights[left], heights[right]) * (right - left);
            maxCapacity = Math.max(maxCapacity, currentArea);
            if (heights[left] > heights[right]) right--;
            else left++;
        }

        return maxCapacity;
    }
}
