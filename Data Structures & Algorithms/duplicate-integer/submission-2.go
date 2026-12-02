func hasDuplicate(nums []int) bool {
    h := make(map[int]int)
    for _, val := range nums {
        if h[val] == 1 {
            return true
        }
        h[val] = 1
    }

    return false
}
