/***********How to use the 'type' Keyword in Typescript
 *
 * type is the  keyword in Typescript useful for creates the custom name.
 *
 * type can used in any data type like string , number , boolean , undefined , null ( these 3 are primitives means once you declared you cannot change)
 * and also used in complex data types like array, objects also
 *
 *
 */
var customername = "John";
var customername2 = "Medhansh";
//var Johnage :number = 12;   //we can try like this normal
var JohnAge = 24;
var employeeAge = 34;
var employeeSalary = 2000;
var employeeStatus = true;
var kidName = "Kushal";
var customerDetails_1 = {
    pname: "John",
    page: 25,
    psalary: 25000,
    pstatus: true
};
console.log(customerDetails_1.pname);
console.log(customerDetails_1.page);
console.log(customerDetails_1.psalary);
console.log(customerDetails_1.pstatus);
var customerDetails_2 = {
    pname: "Johny",
    page: 35,
    psalary: 200000,
    pstatus: true
};
console.log(customerDetails_2.pname);
console.log(customerDetails_2.page);
console.log(customerDetails_2.psalary);
console.log(customerDetails_2.pstatus);
