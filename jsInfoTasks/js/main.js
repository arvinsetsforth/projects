
  // Write the function camelize(str) that changes dash-separated words like “my-short-string” into camel-cased “myShortString”.

//That is: removes all dashes, each word after dash becomes uppercased.

function camelize(str){
  return str.split('-').map((x,i) => i > 0 ? `${x[0].toUpperCase()}${x.slice(1)}`: x).join('')
}


  // Write a function filterRange(arr, a, b) that gets an array arr, looks for elements with values higher or equal to a and lower or equal to b and return a result as an array.

// The function should not modify the array. It should return the new array.


function filterRange(arr,a,b){
  return arr.filter((x) => x >= a && x <= b)
}


// Write a function filterRangeInPlace(arr, a, b) that gets an array arr and removes from it all values except those that are between a and b. The test is: a ≤ arr[i] ≤ b.

// The function should only modify the array. It should not return anything.

function filterRangeInPlace(arr,a,b){
   for(let i = 0; i < arr.length;i++){
    if (a < arr[i] && arr[i] > b) {
    arr.splice(i,2)

    }
   }
}


let arr = [5, 2, 1, -10, 8];

arr.sort((a,b) => b - a)

// ... your code to sort it in decreasing order
function copySorted(arr){
    let newArr = arr.slice()
    return newArr.sort((a,b) => a.localeCompare(b))
}

let arr1 = ["HTML", "JavaScript", "CSS"];

let sorted = copySorted(arr1);



class Calculator{
    constructor() {

    }

    calculate(str){
        str =  str.split(' ')
        if(str[1] == '+') return parseInt(str[0]) + parseInt(str[2])
        if(str[1] == '-') return parseInt(str[0]) - parseInt(str[2])
    }
    addMethod(name, func){
        this.calculate
    }
}



let cal = new Calculator

console.log(cal.calculate("1 - 10"))