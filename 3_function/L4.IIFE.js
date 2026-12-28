// IIFE
//Immediately invoked function expressions(iife)

//global scope ke pollution se problem  hoti ai kai baar jo bhi declartion hai
//ya variables ,toh uske pollution ko htane ke liye IIFE use karte hai

//example
//()() ;         //syntax of IIFE 
//1st for function call    // 2nd for excution


(function chai(){
    //this called as named IIFE
    console.log(`db database`);
})();     //must use ';' to stop immediate function so that next function can called, line 14

(()=>{     // arrow function
    console.log(`db two`)
})();//no error 

((name)=>{
    console.log(`db two ${name}`)
})('venkat');      //no error
 /// same as name('argument')