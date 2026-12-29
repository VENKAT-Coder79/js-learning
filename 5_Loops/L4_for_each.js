//for each method
const coding=["java","cpp","python","html","ruby"]
// coding.forEach( function(item){
//        console.log(item);
// });
// coding.forEach( (i)=>{          //arrow function          
//     console.log(i);
// })

// function printme(item){
//     console.log(item);
// }
// coding.forEach(printme);  //valid

// coding.forEach((item, index,arr) => {  //important ////////////
//     console.log(item,index,arr);
// })

const user=[
    {
        lanname:'javascript',
        lanfile:'js'
    },
    {
        lanname:'python',
        lanfile:'py'
    },
    {
        lanname:'c++',
        lanfile:'cpp'
    },
]
user.forEach((item)=>{
    console.log(item.lanname);
})


