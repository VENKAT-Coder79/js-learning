const username="";  //assume false value ,so else condn

if(username){
    console.log("if is true");
}
else{
    console.log("no ,else is true");
}

//falsy values
//false  ,  0, -0, Bigint 0n,"",null, undefined  , NaN

//true values
//"0"  ,  "false" , " ", [], {} , function(){},

const emptyobj={}

if(Object.keys(emptyobj).length === 0){
    console.log(" empty object");
}

//nullish coalescing operator (??) : null value ??  undefined value

let val1;
//val1=5 ?? 10;      //5
//val1=null ?? 10;     //10
val1=undefined ?? 99    //99
console.log(val1);  ///99

console.log(null ?? 40 ?? 50);  //40

//ternary operator
//condition ? true: false
