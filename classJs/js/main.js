// import josh from './assist.js';
// import {add, subtract, multiply, divide} from './assist.js';


// console.log(add(1, 2));
// console.log(subtract(1, 2));
// console.log(multiply(1, 2));
// console.log(divide(1, 2));



// let person = {
//     name: 'John',
//     age: 30,
//     city: 'New York'
// }


// // let {name, age, city} = person;

// let name = person.name 
// let age = person.age
// let city = person.city
// console.log(name);

// name = 'Jane';
// console.log(age);
// console.log(city);
// console.log(person)


// let array1 = [1,2,3];
// let array2 = [4,5,6];
// array1.push(...array2);
// console.log(array1);


// let object1 = { firstName: 'John', lastName: 'Brown' }
// let object2 = { age: 25 }
// let mergedObject = {...object1, ...object2 }
// console.log(mergedObject);


// function speak(str = 'Hello') {
//     return (`${str} world`);
// }

// const speak1 = function (str = 'Hello') {
//     return (`${str} world`);
// }


// const speak2 = str => (`${str} world`);


// console.log(speak('Hello'));
// console.log(speak1('Hello'));
// console.log(speak2('Hello'));



// // const doubled = numbers.map(number => number * 2);
// // console.log(doubled);


// // const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
// // console.log(sum);



const find = ( arr,condition ) => {
    for(let i = 0; i < arr.length; i++) {
        if(condition(arr[i])) {
            return arr[i];
        }
    }
    return undefined;
}
const numbers = [12, 23, 59, 75, 96];



console.log(find(numbers, a => a ==30));


console.log([12, 23, 59, 75, 96].findIndex(number => number > 500));
console.log([12, 23, 59, 75, 96].filter((number,m) => m%2 ==0));

