//types of datatypes
//1) primitive

//7 types
//string, number ,boolean, null, //undefined, symbol, bigint

// const score=100;
// const value=100.3;

// const isloggedin=false;
// const outside=null;
// let useremail;

// const id=Symbol('124');
// const id2=Symbol('124');

// console.log(id=== id2);

// const bigNumber=23456789123456789;

// //non-primitive(Reference)

// //array ,objects,functions

// const heros=["anos","shadow","demonking"];
// let myobj={
//     name:"venkat",
//     age:23,
// }
// const myfunction=function(){
//     console.log("venkat-rich");
// }
// console.log(typeof id2);
// console.log("id1", id);
// console.log("id2",id2);

// myfunction();
//  console.log(myfunction);


/** ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */

//memory type
//stack(primitive)
//heap(non-primitive)


let myyoutube="venakt";
let anotheryt=myyoutube;
console.log(anotheryt);

anotheryt="chaiaurcode";

console.log(anotheryt);
console.log(myyoutube);

let user1={
    email:"venkat",
    upi:"code-rich",
}
let user2=user1;
 user2.email="bhushan";
 console.log(user1.email);
 console.log(user2.email);
 



