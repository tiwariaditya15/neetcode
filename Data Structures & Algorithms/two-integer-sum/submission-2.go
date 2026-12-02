func twoSum(nums []int, target int) []int {
    hMap := make(map[int]int)
    for idx, num := range nums {
        remainderIdx, exists := hMap[target - num]
        if (!exists) {
            hMap[num] = idx
        } 

        if (exists) {
            return []int{remainderIdx, idx}
        }
    }
    return []int{}
}
