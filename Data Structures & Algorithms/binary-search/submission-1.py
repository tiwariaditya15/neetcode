class Solution:
    def search(self, nums: List[int], target: int) -> int:
        l = len(nums)
        s, e = 0, l - 1

        while s <= e:
            mid = (s + e) // 2
            if nums[mid] == target:
                return mid
            elif target < nums[mid]:
                e = mid - 1
            else:
                s = mid + 1
        return -1
            
        