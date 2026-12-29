//reduce (accumulator,currentvalue),initialvalue
const mynumbs=[1,2,3,4,5,6,7,8]

// const newnumbs=mynumbs.reduce(function (acc,curr) {
//     console.log(`acc is ${acc} and curr is ${curr}`)
//     return acc+curr;
// },3);  //accumulator starting values

const newnumbs=mynumbs.reduce((acc,curr)=>(acc+curr),0)   
//shortcut arrow function as previous
console.log(newnumbs);