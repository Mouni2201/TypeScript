  



  /* single datype tpe*/
let cusomerPrice1 : number ;
cusomerPrice1 = 123;


/* multidaatype*/
let cusomerPrice2 : number | string;
cusomerPrice2  = 1000;
cusomerPrice2  = "1000";   //Tech guy



/*function*/

function getCustomerName() : string{
    return "_________";
}
getCustomerName();

function printMessage() : void{
    console.log("__________");

}
printMessage();


//name should be string           //done
//cusLocation should be string    //done
// return type should be void     //done;

function customerDetails(name:string , cusLocation:string)  : void {
    // i am not prining any thing
}

customerDetails("John" , "UK");

//id should be number           //done
//cusLocation should be string    //done
//status should be boolean     //done
// return type should be non-void  better take string   //done;


function employeeDetails(id:number, cusloc:string, status:boolean) :string{
    return "Hey!!! Iam from UK";
}
employeeDetails(123, "US", true);

//typecasting one type to another type...
//as keyword to convert one type to aonther type

var employeeName : unknown = 1;
var sEmployeeName = employeeName as string; //string
sEmployeeName = "samsung";
//sEmployeeName = 113;

var productName : unknown = 1000;
var sProductName = productName as number; //number
sProductName = 23455;





