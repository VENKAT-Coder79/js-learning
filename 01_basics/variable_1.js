const account_id= 14432
let accountEmail="venkat@gmail.com"
var accountPassword ="vebhushan"
accountCity="Patna"
 
let accountState;  //memory value-undefined

/*
prefer not to use 'var'
because of the issue in block scope and functional scope
*/

//account_id=2   //shows error //invalid
console.log(account_id);

accountEmail="bhu@yo.com"  //no error /valid
accountPassword="bhu"    //no error /valid
accountCity="up"         //no error //valid

// console.log(accountEmail);
// console.log(accountPassword);
// console.log(accountCity);

//instead of writing console.log baar baar ,you can also
console.table([account_id,accountEmail,accountPassword,accountCity,accountState]) 




