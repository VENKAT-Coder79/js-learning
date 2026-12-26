//singleton
const mysym=Symbol("key1")
//object literals
const jsuser={
    name:"venkatRich",
    "full name":"venkatesh bhushan",
    age:21,
    [mysym]:"key1",
    location:"patna",
    email:"venkat@gmail",
    islogged:false,
    lastlonging:["monday","saturday"]
}


// console.log(jsuser.email); //generally we use thid to access
// console.log();
// console.log(jsuser["email"]); //best  method to use
//console.log(jsuser["full name"]);//you cant use jsuser.full name

//console.log(typeof jsuser[mysym]);//string
// console.log(jsuser[mysym]);

// jsuser.email="bhushan@gpt.com"; //changes applied
// //Object.freeze(jsuser);  //fixed/freeze now
// jsuser.email="lol@no.gmail.com"; //cant modify as it freezed
//console.log(jsuser);

jsuser.greeting=function(){
    console.log("hello js user");
}
console.log(jsuser.greeting);  //[function(anonymous)]

jsuser.greetingTWO=function(){
    console.log(`hello js user,${this.name}`);
}
console.log(jsuser.greeting());
console.log(jsuser.greetingTWO());




