//array
/**In JavaScript, arrays aren't primitives but are instead Array objects with the following core characteristics:

JavaScript arrays are resizable and can contain a mix of different data types. (When those characteristics are undesirable, use typed arrays instead.)
JavaScript arrays are not associative arrays and so, array elements cannot be accessed using arbitrary strings as indexes, but must be accessed using non-negative integers (or their respective string form) as indexes.
JavaScript arrays are zero-indexed: the first element of an array is at index 0, the second is at index 1, and so on — and the last element is at the value of the array's length property minus 1.
JavaScript array-copy operations create shallow copies. (All standard built-in copy operations with any JavaScript objects create shallow copies, rather than deep copies). */

const arr = [0, 192, 394, 49,];
const myheros=["superman","ironman","spiderman"];

const myarr2=new Array(0,1,2,3,4,5,6,7,8,9);

// console.log(myarr2);
// console.log(myarr2[3]);

////////////ARRAY  METHODS/////////
// myarr2.push(10);
// console.log(myarr2);
// myarr2.pop(); //pop 10

// myarr2.pop();
// myarr2.pop();
// console.log(myarr2);

// myarr2.unshift(200);
// console.log(myarr2);

// myarr2.shift();    //pop from front
// console.log(myarr2);

// console.log(myarr2.includes(100)); // false 100 is not array
// console.log(myarr2.includes(8)); // true

//console.log(myarr2.indexOf(6));


// const newarr=myarr2.join();
// console.log(typeof myarr2);  //object  [0,1,2,3,4,5,6];
// console.log(typeof newarr);    //string 0,1,2,3,4,5,6,


////////////slice and splice
// console.log("A",myarr2);

// const myn1=myarr2.slice(1,3); //exclude index 3 and no change original array
// console.log("slice",myn1);

// console.log("B",myarr2);

// const myn2=myarr2.splice(1,3); //including index 3 and modify in array
// console.log("splice",myn2); //[1,2,3]
// console.log("C",myarr2);  //[0,4,5,6,7,8,9]




// console.log(myarr2);


