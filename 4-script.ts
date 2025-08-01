


/***********How to use the 'type' Keyword in Typescript
 * 
 * type is the  keyword in Typescript useful for creates the custom name.
 * 
 * type can used in any data type like string , number , boolean , undefined , null ( these 3 are primitives means once you declared you cannot change)
 * and also used in complex data types like array, objects also
 * 
 * 
 */

var customername : string = "John";
type name = string;
var customername2:name = "Medhansh";

type age  = number;
//var Johnage :number = 12;   //we can try like this normal
var JohnAge:age = 24;

type salary = number;
type status = boolean;

var employeeAge:age = 34;
var employeeSalary:salary = 2000;
var employeeStatus:status = true;

type Kushal = string;
var kidName:Kushal = "Kushal";



//we cannot use type into the inheritance concept and you can't givw ref to the class

//either type or interface

//you cannot give personInfo reference to class
type personInfo = {
    pname : string,
    page : number,
    psalary : number,
    pstatus : boolean

}

interface IpersonalInformation{
    pname : string,
    page : number,
    psalary : number,
    pstatus : boolean
}


var customerDetails_1 : personInfo = {
    pname : "John",
    page : 25,
    psalary : 25000,
    pstatus : true

}
console.log(customerDetails_1.pname);
console.log(customerDetails_1.page);
console.log(customerDetails_1.psalary);
console.log(customerDetails_1.pstatus);


var customerDetails_2 : IpersonalInformation = {
    pname : "Johny",
    page : 35,
    psalary : 200000,
    pstatus : true

}
console.log(customerDetails_2.pname);
console.log(customerDetails_2.page);
console.log(customerDetails_2.psalary);
console.log(customerDetails_2.pstatus);





