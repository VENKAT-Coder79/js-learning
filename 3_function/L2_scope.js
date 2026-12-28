{
    let a=10  //block scope
    const b=20 //block scope
    var c=30  //global scope
    //console.log(a);
    //console.log(b);
    //console.log(c)
    

}


var c=909
//console.log(a);
//console.log(b);
//console.log(c);


function one(){
    const username="venkat"

    function two(){
        const website="youtube"
        console.log(username);
    }
    //console.log(website);//cannot acces the inside block  scope elements as //outer
    two();
}

one();
console.log(addone(6));
function addone(num1){
    return num1+1
}
//console.log(addone(5));
console.log(addtwo(5));
const addtwo=function(num){
    return num+2;
}
// console.log(addtwo(7));