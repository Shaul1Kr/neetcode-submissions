class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let min = prices[0];
        let bestProfit = 0;
        for (let price of prices) {
            if (price < min) {
                min = price;
            } else {
                bestProfit = Math.max(bestProfit, price - min);

            }
        }
        return bestProfit;
    }
}
