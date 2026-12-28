// const  user={
//     username:"venkatesh",
//     price:999,

//     welcomeMESSAge:function(){
//         console.log(`${this.username}, welcome to website`),
//         console.log(this);
//     }
// }
// user.welcomeMESSAge();
// user.username="sam"
// user.welcomeMESSAge();

//console.log(this);  //{}

// let usernameA="hitesh";    //undefined
// function chai(){
//     //let usernameA="hitesh";
//     console.log(this.usernameA); //undefined
// }
// chai();



// const chai=function(){
//     let username="venkat"
//     console.log(this.username);
// }
const chai=() =>{                  ///////////arrow function?//////////
    let username="venkat"
    console.log(this);
}

//chai();

//() => {}  //syntax

// const add=(num1,num2) => {
//     return num1+num2;
// }
// const add=(num1,num2) => (num1+num2);   //we can write this as
// console.log(add(3,9));  

//note------use 'RETURN' in '{}' (line 38)and no need in '()'  ////line 41 

// const two=(n1,n2) => ({username:"venkat"})
// console.log(two(5,7));  //{username: 'venkat'}