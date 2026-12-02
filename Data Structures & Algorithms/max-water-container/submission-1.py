class Solution:
    def maxArea(self, heights: List[int]) -> int:
        # Brute Force O(n^2)
        # maxArea = 0
        # for h in range(len(height)):
        #     for i in range(h + 1, len(height)):
        #         area = (i - h) * min(height[h], height[i])
        #         maxArea = max(maxArea, area)
        # return maxArea

        # Linear Time O(n)
        maxArea = 0
        l, r = 0, len(heights) - 1

        while l < r:
            area = (r - l) * min(heights[l], heights[r])
            maxArea = max(area, maxArea)

            if heights[l] < heights[r]:
                l += 1
            elif heights[l] > heights[r]:
                r -= 1
            else:
                r -= 1
        
        return maxArea
        
        