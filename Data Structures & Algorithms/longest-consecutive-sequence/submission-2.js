class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const numSet = new Set(nums);
        let longestSeq = 0;

        for (let i = 0;i < nums.length; i++) {
            if (!numSet.has(nums[i] - 1)) {
                let currentSeqLength = 0;
                while (numSet.has(nums[i] + currentSeqLength)) {
                    currentSeqLength++;
                }

                longestSeq = Math.max(longestSeq, currentSeqLength);
            }
        }
        return longestSeq;
    }
}
