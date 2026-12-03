class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        for row in range(0, len(matrix)):
            for col in range(0, len(matrix[row])):
                if matrix[row][len(matrix[row]) - 1] == target:
                    return True
                elif target < matrix[row][len(matrix[row]) - 1]:
                    # binary search
                    s = col 
                    e = len(matrix[row]) - 1
                    while s <= e:
                        mid = (s + e) // 2
                        if target == matrix[row][mid]:
                            return True
                        elif target < matrix[row][mid]:
                            e = mid - 1
                        else:
                            s = mid + 1
                else:
                    continue
        return False