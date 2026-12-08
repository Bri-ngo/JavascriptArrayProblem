const Table = [1, -2, 3, 4, -9, 6];

function getMaxSubSum(arr) {
    let array = arr;
    let results = []; //storing results to compare between them.
    let sum; //sum of an iteration.
    
    function calculateBlockSumDecrementingArrayLength (array) {
        let arrayLength = array.length - 1;
        do {
            sum = 0;
            for (let a = 0; a <= arrayLength; a++) {
                sum = sum + array[a]
            }
            results.push(sum);
            arrayLength--;
        } while (arrayLength >= 0);
        console.log(results);
    }

    function calculateBlockSumIncrementingLoopVariable (array) {
        let arrayLength = array.length - 1;
        let start = 0;
        do {
            sum = 0;
            for (b = start; b <= arrayLength; b++) {
                sum = sum + array[b]
            }
            results.push(sum);
            start++;
        } while (start <= arrayLength);
        console.log(results);
    }

    function calculateBlockSumAtEachCoupleElements (array) {
        let arrayLength = array.length - 1;
        let coupleElementResult = []; //sum of the addition of two elements only.
        sum = 0;
        for (let c = 0; c < arrayLength; c++) {
            sum = array[c] + array[c+1]
            coupleElementResult.push(sum);
        }
        results.push(coupleElementResult);
        console.log(results);
    }
    function recordNumberCombination (){}

    // calculateBlockSumDecrementingArrayLength(array);
    // calculateBlockSumIncrementingLoopVariable(array);
    calculateBlockSumAtEachCoupleElements(array);
}

getMaxSubSum(Table);

/*
first CALC: calculate the whole block (add all the elements of the array together) and push to results array.


second CALC: calculate the whole block but exclude adding the final number, meaning the array's length will decrease at each iteration, add each iteration 
result to the result array:
1- we have array [] and sum = 0.
2- we calculate sum = sum + array [i] with i < array.length.
3- we push sum into results array.
4- we decrease array.length by 1.
5- repeat until array's length is 0.


third CALC: same as the second but exclude adding the first number, the array's starting value will be upped at each iteration, add each iteration 
result to the result array:
1- we have array [] and sum = 0.
2- we calculate sum = sum + array [i] with i < array.length.
3- we push sum into results array.
4- we increase i value by 1.
5- repeat until i's value is equal to array.length.

forth RECORD: record the combination of numbers used to reach the result and push it into the results array alongside the actual result. Example : 
sum = calculated number, combination used to calculate that number;
results.push(sum)

COMPARE : compare between the elements to find the largest and return it and it's combination.

6/12/2026 calculation functions are wrong, you need to do a loop inside of a loop to decrease or exclude beginning of the array depending on the function.
8/12/2026 managed to get the second function to calculate correctly while decrementing the array's length and storing each iteration value into the result[].
          since it already calculates the full array in the first iteration i deleted the fullBlockCalc function.
          Second function that increments the loop variable is somewhat trickier, the variables does not revert to zero after each iteration.
          Solution:
          had to initialize the loop variable to another variable outside of the loop as a starting value and increment that value at each iteration.
          Third function calculates the sum of each double digits, example [1, 2, 3, 4, 5] calculates 1 + 2, then 2 + 3 and so on.

*/