const name="venkteshbhushan";
const repocount=11;

//console.log(name+ repocount+" done");  //old method

console.log(`hello my name is ${name}and  repo is ${repocount}` ); //best method

const gamename=new String('venkat-bhushan-code-rich');

console.log(gamename[3]); //k

console.log(gamename.__proto__); //ouput-{}

console.log(gamename.length);
console.log(gamename.toUpperCase());
console.log(gamename.charAt(5));
console.log(gamename.indexOf('t'));

const newsub=gamename.substring(0,5)
console.log(newsub);

const anotherstr= gamename.slice(-12,8);
console.log(anotherstr);

const trimstr="         venkat-code-rich    ";

console.log(trimstr);
console.log(trimstr.trim());

console.log(gamename.split('-'));  //[ 'venkat', 'bhushan', 'code', 'rich' ]










