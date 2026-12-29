//object iterations
const myobject={
    js:'javascript',
    cpp:'c++',
    rb:'ruby'
}
///////////  'for in' loop    ///////////
for (const key in myobject) {
    console.log(`${key} value is ${myobject[key]}`);
}