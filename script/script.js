const Table = [1, -2, 3, 4, -9, 6];

function getMaxSubSum(arr) {
    let array = arr;
    let arrayLength = array.length - 1;
    let splits = []; //to store split arrays
    let results = []; //storing results to compare between them.
    let sum; //sum of an iteration.
    let combination = []; //combination that resulted the sum.
    for (let a = arrayLength; a >= 1; a--) {
        let firstSubArray = array.slice(0, a);
        let secondSubArray = array.slice(a);
        // console.log(`first sub array: ${firstSubArray}. second sub array: ${secondSubArray}`);

        sum = function (subArray) { return subArray.reduce((accumulator, currentValue) => accumulator + currentValue, 0) };
        let firstSum = sum(firstSubArray);
        let secondSum = sum(secondSubArray);
        // console.log(`first sum :${firstSum}, second sum: ${secondSum}.`);

        splits.push(firstSubArray);
        splits.push(secondSubArray);
        // console.log(`arrays ${splits}`);

        results.push(firstSum);
        results.push(secondSum);
        // console.log(results);
        
        // let combined = {ArrayCombination: `${splits}`, ArraySum: `${results}`};
        // combination.push(combined);
        // console.log(combination);
    }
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

9/12/2026 Yesterday while sleeping i realized that creating a function for each possible combination is a hassle and that it is kind of wasteful.
          so i came up with a new algorithm that goes like this :
          1- create a loop that splits the array by one element at each iteration, something like this :
          loop 1 : [1, -2, 3, 4, -9, 6]
          loop 2 : [1, -2, 3, 4, -9], [6]
          loop 3 : [1, -2, 3, 4], [-9, 6] and so on until 
          this gives us 2 sub arrays.
          2- calculate each sub array's sum, put it in the sum variable.
          3- record each sub array, put it in the combinations variable.
          4- push both variables into the results array, best as an object so that we can print the combination associated with the largest sum.
          5- once that loop finishes (by reaching a value of 0), we update the original array that is to be looped upon by deleting the first and last
             elements of that array. example: 
             first outer loop covers the [1, -2, 3, 4, -9, 6], second loop covers [-2, 3, 4, -9].
          6- repeat step 1. 
             but if the outer loop's array (original array) has a length that is even, the script stops at array length 1.
             if the length is odd script stops at array length 0.

*/