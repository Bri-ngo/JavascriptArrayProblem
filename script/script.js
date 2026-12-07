const Table = [1, -2, 3, 4, -9, 6];

function getMaxSubSum(arr) {
    let array = arr;
    let results = []; //storing results to compare between them.
    let sum;

    function calculateFullBlockSum (array) {
        let arrayLength = array.length - 1;
        for (let a = 0; a <= arrayLength; a++) { 
            sum = 0;
            sum = sum + array[a];
            }
            results.push(sum);
            return results;
    }

    function calculateBlockExcludingEndSum (array) {
        let arrayLength = array.length - 1;
        for (let a = 0; a <= arrayLength; a++) {
            sum = 0;
            for (let b = 0; b <= arrayLength; b++) {
                sum = sum + array[b]
            }
            results.push(sum);
            arrayLength--;
        }
        return results;
    }
    console.log(calculateFullBlockSum(array));
    console.log(calculateBlockExcludingEndSum(array));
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


COMPARE : sum is the largest of the results results.

6/12/2026 calculation functions are wrong, you need to do a loop inside of a loop to decrease or exclude beginning of the array depending on the function.
*/