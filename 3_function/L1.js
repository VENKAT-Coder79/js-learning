
function add(num1,num2){  //parameters -num1,num2  
    //console.log("sum is",num1+num2)
    return num1+num2;
}
//add(6,9);//15
//add(6,"9");//69 string sum
const result=add(8,8)  //here 8,8 is called Arguments
//console.log("result is",result);


function islogged(username){
    if(!username){      //'undefined' tells false ,so !username for true value
        console.log("please enter a valid username")
        return 
    }
    return `${username} just logged in`
}
//console.log(islogged("venkat"));  
//console.log(islogged(""));  //blank space
//console.log(islogged());  //undefined

//function prices(...num1){   // use of rest operator
    //return num1;
//}
// console.log(prices(200)); //valid for 1 input,what if multiples see line 26
//console.log(prices(2,38,31,30,1,3))  //2, use 'rest' operator
//console.log(prices(2,38,31,30,1,3))  //becomes array, use 'rest' or '...' opertor

const user = {
    username: "venktesh",
    price: 1999
}
function handleobjects(anyobject){
    console.log(`Username is ${anyobject.username} and its price is ${anyobject.price}`);
}
//handleobjects(user);
handleobjects({
    username:"VENKATRICH",
    price:99999
})



