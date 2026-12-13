// console.log(Date);
// console.log(Date());

// let mydate=new Date();
// console.log(mydate.toString());
// console.log(mydate.getDate());
// console.log(mydate.getFullYear());
// console.log(mydate.getTimezoneOffset());
// console.log(mydate.toDateString());
// console.log(mydate.toJSON());
// console.log(mydate.toLocaleString());
// console.log(typeof mydate);


// let mycreatedate=new Date(2026,0,13);
let mycreatedate=new Date("12-13-2026");

// console.log(mycreatedate.toLocaleString());
// console.log(mycreatedate.toString());
// console.log(mycreatedate.toJSON());

// let mytimestamp=Date.now();
// console.log(mytimestamp);
// console.log(mycreatedate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newdate=new Date();
//console.log(newdate);
//console.log(newdate.getMilliseconds());
//console.log(newdate.getMonth()+1);  //add 1 because monday and january starts with 0
newdate.toLocaleString('default',{
        weekday:"long",
        timeZone:'IST',
})
console.log(newdate);










