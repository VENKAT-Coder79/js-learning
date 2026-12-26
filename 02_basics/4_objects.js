//console.log(`hello`);

//const { use } = require("react");

const tinderuser=new  Object();  //singleton object
//const tinderuser={};  //non- singleton object
// console.log(tinderuser);

tinderuser.id="12345abc";
tinderuser.name="venkat";
tinderuser.islogged=true;
// console.log(tinderuser);

const regularuser={
    eamil:"sum@gmail.com",
    fullname:{
        username:{
            firstname:"venkat",
            lastname:"bhushan"
        }
    }
}
// console.log(regularuser.fullname.username.lastname);
// console.log(regularuser);

const obj1={1:"p",2:"q"}
const obj2={3:"r",4:"s"}

//const obj3=Object.assign({},obj1,obj2);
const obj3={...obj1,...obj2}  //best method ,see 2_array file
//console.log(obj3);

const users=[
   {
    id:1,
    email:"mius"
    },
   {
    id:2,
    email:"mius"
    },
   {
    id:3,
    email:"mius"
    }
]
//console.log(users[1].email);

console.log(tinderuser);
console.log(Object.keys(tinderuser));
console.log(Object.values(tinderuser));
console.log(Object.entries(tinderuser));

console.log(tinderuser.hasOwnProperty('islogged')); //true ,it present in this or not