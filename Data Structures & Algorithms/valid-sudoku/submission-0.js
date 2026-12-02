class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = new Map();
        const cols = new Map();
        const squares = new Map();

        for (let r = 0;r < 9; r++) {
            for (let c = 0;c < 9; c++) {
                const cell = board[r][c];
                const currentSubArrayIdx = `${Math.floor(r/3)}${Math.floor(c/3)}`
                if (cell === ".") {
                    continue;
                }

                // Check all conditions here
                if (
                    rows.get(r)?.has(cell) || 
                    cols.get(c)?.has(cell) ||
                    squares.get(currentSubArrayIdx)?.has(cell)
                ) {
                    return false;
                }

                rows.set(r, new Set(rows.get(r)).add(cell))
                cols.set(c, new Set(cols.get(c)).add(cell))
                squares.set(currentSubArrayIdx, new Set(squares.get(currentSubArrayIdx)).add(cell))

            }
        }

        return true;
    }
}
