const fs = require('fs');
const readline = require('readline');

const file = fs.createReadStream('rednosedreports.txt');
const lines = readline.createInterface({
    input: file,
    crlfDelay: Infinity
});
let safeReports = 0;

lines.on('line', (line) =>{
    const nums = line.trim().split(/\s+/).map(Number);

    // check for order while prevent repeats
    const isAscending = nums.every((num, i, arr) => i === 0 || (num > arr[i - 1] && num - arr[i - 1] <= 3));
    const isDescending = nums.every((num, i, arr) => i === 0 || (num < arr[i - 1] && arr[i - 1] - num <= 3));

    if(isAscending || isDescending){ safeReports++;  }
})

lines.on('close', () =>{
    console.log("Safety Reports: " + safeReports);
})

