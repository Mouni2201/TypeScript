/*********************Enums
 *
 * Enum is a kind of special class which represents the group of the constant integer value.
 *
 * By default enum start to initilize the variable with the 0 and then it will increase the count.
 *
 *
 *  ***************/
var customer_Names;
(function (customer_Names) {
    customer_Names[customer_Names["william"] = 0] = "william";
    customer_Names[customer_Names["John"] = 1] = "John";
    customer_Names[customer_Names["Andy"] = 2] = "Andy";
    customer_Names[customer_Names["Mary"] = 3] = "Mary";
})(customer_Names || (customer_Names = {}));
console.log("William number is: " + customer_Names.william); //William number is: 0
console.log("John number is: " + customer_Names.John); // John number is: 1
console.log("Andy number is: " + customer_Names.Andy); //Andy number is: 2
console.log("Mary number is: " + customer_Names.Mary); //MAry number is: 3
// enum CustomerNames_1{
//     william = 101,
//     John = 201,
//     Andy = 301,
//     Mary = 401
// }
// console.log("William numbers is: " + CustomerNames_1.william);  //William number is: 101
// console.log("John numbers is: " + CustomerNames_1.John);     // John number is: 201
// console.log("Andy numbers is: " + CustomerNames_1.Andy);       //Andy number is: 301
// console.log("Mary numbers is: " + CustomerNames_1.Mary);        //MAry number is: 401
// enum CustomerLoc{
//     william = "IND",
//     John = "AUS",
//     Andy = "US",
//     Mary = "UK"
// }
// console.log("Willam Location: " + CustomerLoc.william);
// console.log("Willam Location: " + CustomerLoc.John);
// console.log("Willam Location: " + CustomerLoc.Andy);
// console.log("Willam Location: " + CustomerLoc.Mary);
// // var data = "IND"
// // if(data=="IND"){
// // }
// // if(data == CustomerLoc.william){
// //     //this one is readable
// // }
// enum Roles{
//     admin = 1,
//     user = 2,
//     viewer = 3
// }
// var myRoleId = 1;
// if(myRoleId == 1){
//     //can't readable
// }
// if(myRoleId == Roles.admin){
//     //this one is readable
// }
// enum alertMessage{
//     success = "Operation completed successfully.",
//     Error = "An error occurred during the operation.",
//     Warning = "Please check your input.",
//     Info = "This is an informational message."
// }
// var apiMessage = "success";
// if(apiMessage == alertMessage.success){
//     console.log("Operation completed successfully.")
// }
