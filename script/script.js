const Table = [1, -2, 3, 4, -9, 6];

function getMaxSubSum(arr) {
    let array = arr;
    let arrayLength = array.length - 1;
    let results = []; 
    let sum; 
    let max;
    let largest;

        function arraySum(arr) {
            return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
        }

        for (let i = 0; i < arrayLength; i++) {
            max = array[0];
            //finding biggest element.
            if (array[i] > max) { 
                max = array[i];
            }
        }
        //comparing biggest element with the sum of the whole array.
        if (max > arraySum(arr)) {
            largest = max;
        }
        else {
            largest = "not found";
        }
    console.log(max);
    console.log(arraySum(arr));
    console.log(largest);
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
            
             4:50 pm, i actually realized i can get the result of the sum of different array iterations by just subtracting the popped element.
             meaning if i have [1, -2, 3,4 -9, 6] and it's sum is -3, i can get the sum of [1, -2, 3,4 -9] by just subtracting -3 from [6] (popped element).
             and that will be done for the second time when we pop the elements from the start. 

             Another possible function is to just see the difference between every combination of elements, and the one with the biggest positive difference
             is the winner, example: we have [1, -2, 3,4 -9, 6], difference between 1 and -2 is -1, we discard it since it's less than zero.
             we want the difference to be at best above 0 and at worse 0. we do it again for -2 and 3, we get 1, then 3 and 4, 1 again, then 4 and -9
             we get -5 so it's discarded, then -9 and 6 it gives -3 also discarded. but now we have two combinations with the same largest diff number.
             what we do here is we just calculate the combinations with the top diff number and see which one has the largest result.
             of course i only mentioned the double digit combination but it can be applied to the last element popping and first element popping functions
             and iterate from there.

10/12/2026 after much thinking i realized i was looking at the problem from a wrong point of view, the last comment i wrote was wrong for checking 
           the difference between each combination.
           the better approach now is: 
           0-to check for the largest number in the array, and compare it with the sum of the combination of the rest.
           1-to check for a substring with the most organized elements. ex : [1, -2, 3, 4, -9, 6] has the organized substring [3, 4].
           2-to calculate the sum of the organized substring.
           3-if there are multiple organized substrings we compare their sums to see which one has the largest.
           4-we check the element right before and after the substring in the original string.
                if the element right BEFORE the substring does not equal subString[0] - 1 we check : 
                    if it is lower we check the sum of it added to the number before it, if that sum = subString[0] - 1 we add that combo to the substring.
                    if it is bigger we add that number to the substring from the start, before [0] i mean.
                if the element right AFTER the substring does not equal subString[n] + 1 we check :
                    if it is lower we check the sum of it added to the number after it, if that sum = substring[n] + 1 we add that combo to the substring.
                    if it is bigger we add that number to the substring from the end, after [n] i mean.

12/12/2026, alright that one isn't working so here's another one : 
            1 - start at array[n], n++ at each iteration
            2 - if array[n] + array[n+1] > array[n]
                then combination = array[n], array[n+1]
                     sum = array[n] + array[n+1]
                     result = [combination, sum]
                else continue
            3 - if result[n][1] + result[n+1][1] > result[n][1]
                then combination = excludeDuplicates(result[n][0] + result[n+1][0])
                then sum = combination.
                else continue

*/