class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        buy = 0
        sell = buy + 1
        maxProfit = 0
        l = len(prices)
        while buy < sell and buy < l and sell < l:
            if prices[buy] > prices[sell]:
                buy = sell
                sell += 1
            else:
                currProfit = prices[sell] - prices[buy]
                maxProfit = max(currProfit, maxProfit)
                sell += 1

        return maxProfit

        