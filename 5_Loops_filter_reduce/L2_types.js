//'for of'  loops

// const arr=[1,2,3,4,7]
// for (const i of arr) {
//     console.log(i);   //1 2 3 4 7
// }

// const greeting="hello venkat";
// for (const i of greeting) {
//     console.log(`each character ${i}`);
// }

//++++++++++++++++++++++ MAP  +++++++++++++++++++++++++++++/
/*The Map object holds key-value pairs and remembers the original insertion order of the keys. Any value (both objects and primitive values) may be used as either a key or a value.*/

const map=new Map();
map.set("a",1);
map.set("b",2);
map.set("c",3);

// console.log(map);
// console.log(map.get("b"));  //value at b
// console.log(map.size);
// console.log(map.keys());
// console.log(map.entries());
// map.set("a",99);
console.log(map);

const mp=new Map()
mp.set("IN","India")
mp.set("USA","united states of America")
mp.set("Fr","france");

for (const [key,value] of mp) {
    console.log(key,'->',value);
}

// const myobject={
//     'game1':"callofduty",
//     'game2':"coc"
// }
// for (const [key,value] of myobject) {  //myobject is not iterable
//     console.log(key,"->",value)  //error
    
// }