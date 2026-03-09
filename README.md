# Red-Nosed Reports Safe Checker

This Node.js script analyzes “Red-Nosed Reports” and counts how many are safe based on the following criteria:
- A report is safe if its levels are either strictly increasing or strictly decreasing.
- Each adjacent level difference must be at least 1 and at most 3.
- Repeated numbers are not allowed in a report.

## Usage

1. Make sure you have Node.js installed.
2. Place your report file in the same directory as the script (e.g., `rednosedreports.txt`).
3. Run the script: ```node rednosedreports.js```

## Credits

This solution is the based off the problem on **Advent of Code 2024 – Day 2: Red-Nosed Reports**.  
Original puzzle: [https://adventofcode.com/2024/day/2](https://adventofcode.com/2024/day/2)
