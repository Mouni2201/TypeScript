

var Customer_ID:number = 1;
//Customer_ID == "eelo"  var can access number only 
Customer_ID = 1245;

var Customer_name:string = "Mounica";
//Customer_name = "1234"  we caan take like this as well
console.log(Customer_name);

var isStatus :boolean = true;
isStatus = true;
console.log(isStatus);

//any  //any keyword can accept any type of value
// let anyValue   :any = "Mounica";
// anyValue = 1234;
// anyValue = true;

//unknow
//unknow keyword can accept any type of value
// let unknowValue :unknown = "ABCD";
// unknowValue = 22;
// unknowValue = true;


//let checking_one :string = anyValue;   // here you can give anyValue variable values
//let checking_one :string = unknowValue;   // here you can't give unknowValue vlaues

//Arrays
var empIDs:number[] = [1,2,3,4,5];
empIDs.push(6);
//empIDs.push("Hello");  //can't
console.log(empIDs);

var empNames  :string[] = ["John", "Lucky"];
empNames.push("Mouni");

console.log(empNames);

//console.log("Hiiiii");


var companyName :readonly string[] = ["TCS"];  
//for readonly we can't add any values just only for read





