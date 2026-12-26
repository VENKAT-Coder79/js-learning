const myheros=["superman","spider","ironman"];
const dc=["batman","flash","hulk","luck"];

///////push()   vs concat()///////

//myheros.push(dc);
// const newheros=myheros.concat(dc);    
// console.log(newheros);
// console.log(myheros[3][1]);


//+++++++++++better method and popular+++++++++/
// const allheros=[...myheros,...dc];     // use 3 dots i.e ...(name of array)
// console.log(allheros);        
//['superman','spider','ironman','batman','flash','hulk','luck']


const anotherarr=[1,2,3,4,[6,7,8,9],7,[8,9,[0,24,56]]];
const brr=anotherarr.flat(Infinity);
console.log(brr);

console.log(Array.isArray("venktesh"));  //false
console.log(Array.from("venktesh")); // convert to array=[v,e,n,k,t,e,s,h];


