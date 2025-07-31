//tuple

var employeeDetails_1 : [number, string, boolean]= [1, "John", true];
console.log(employeeDetails_1[0]);
console.log(employeeDetails_1[1]);
console.log(employeeDetails_1[2]);

var employeeDetails_2 : [number, number, boolean]= [1, 3, true];

var employeeDetails_3 : [string, string, boolean]= ["Mouni", "John", true];


//extract the values frpm array or object to variable(s) //destructuring
//array destructuring
var [customerId, customerName, IsStatus] = [1, "Johny", false];
console.log(customerId);
console.log(customerName);
console.log(IsStatus);

console.log("customerId: " + customerId);
console.log("customerName: " + customerName);
console.log("IsStatus: " + IsStatus);

//object destructuring
var person = {customerName: "Mouni", Age:25};
console.log(person.customerName);  //Mouni
console.log(person.Age);  //25

var {customerName, Age} = person;
console.log("CustomerName: " + customerName);
console.log("Age is: " + Age );



var person1 = { custname: 'John', age: 30 , loc:"bengolore" };
var { custname , age , loc}   = person1;
console.log("cusname " + custname); // John
console.log("age " + age);         // 30
console.log("loc " + loc);         // bengolore


//object
var employeeDetails_4 : {name:string, price:number, loc:string, Isstatus:boolean} = {
    "name"   : "Kushal",
    "price"  :  1000,
    "loc"    :  "Banglore",
    "Isstatus": true
}

console.log(employeeDetails_4.name);
console.log(employeeDetails_4.price);
console.log(employeeDetails_4.loc);
console.log(employeeDetails_4.Isstatus);

var employeeDetails_5 : {studentid:number, StudentName:string} = {
    "studentid" : 1,
    "StudentName" : "Medhansh"

}

//optional properties (?)  for using question mark no need to give string value, if you won't use that option compulsory need to give value.
var cusotmerdeails_8 : {studetid : number , studentname?:string} ={
    "studetid"      : 1,
}
