//
const mynumbers=[1,2,7,3,8,5]

//const plusnumbers=mynumbers.map((num) => (num+10));
//console.log(plusnumbers);

//++++++++++++++ Chaining   ++++++++++++++++++++++++++++++++++++++
const newnumbs=mynumbers
                        .map((num)=>(num*10))
                        .map((num)=>( num+1))
                        .filter((num)=>(num >=40))
console.log(newnumbs);
