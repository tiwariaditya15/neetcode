class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        // Naive Approach
        nums.sort((a, b) => a - b);
        const v = [];
        for (let i = 0;i < nums.length; i++) {
            if (!v.includes(nums[i])) {
                v.push(nums[i]);
            }
        }

        let count = 0, ans = 0;
        for (let i = 0;i < v.length; i++) {
            if (i > 0 && v[i] == v[i - 1] + 1) {
                count++;
            } else {
                count = 1;
            }

            ans = Math.max(ans, count);
        }

        return ans;
    }
}
