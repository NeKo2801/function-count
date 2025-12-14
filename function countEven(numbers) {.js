function countEven(numbers) {
    let count = 0;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            count++;
        }
    }
    return count;
}

let students = ["Anna", "Ronald", "Celine", "Danny"];

for (let i = 0; i < students.length; i++) {
    console.log("Hello, " + students[i] + "!");
}

function findBigNumbers(numbers) {
    let result = [];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > 50) {
            result.push(numbers[i]);
        }
    }
    return result;
}

let nums = [10, 25, 60, 80, 45, 100];

console.log("Even numbers count:", countEven(nums));
console.log("Numbers greater than 50:", findBigNumbers(nums));
