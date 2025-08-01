//interface --> contract

/* Interface
  intrface is nothing but a  contract .. where we are going to provide the methods into it.
*/

//Bad Archti  contract or service


//interfaces can communicate with other interfaces


interface IAgriService extends IAgriFormerRelatedFundsSerivce{
  getCropList() : number;
  PrintCropsList() :void;
}

interface IAgriGovermentRelatedFundsSerivce{
  getFundsListOfSeptember():number[] ;
}

interface IAgriFormerRelatedFundsSerivce{
  getAgriIncome(): string;
}

interface ICscService{
  getJavascriptStudents():string[];
}


class AgriClass implements IAgriService, IAgriGovermentRelatedFundsSerivce{
    getCropList() : number{
      return 1;
    }
    PrintCropsList() : void{
      console.log("Print crop");
    }
    getFundsListOfSeptember():number[]{
      return [1,2,3,4];
    }
    getAgriIncome(): string{
      return "John";
    }
}

class CssImplementation implements ICscService{
  getJavascriptStudents():string[]{
    return ["John", "sravs"];
  }
}
// class AgricultureClass{
//     getCropListOfSeptember(){
//         return ["______", "________"];
//     }
//     getTypescriptClassStudents(){
//         //
//     }
// }


// class TypescriptClass{
//      getCropsListofSeptember(){
//         return [""];
//      }
//      getTypescriptClassStudents(){
        
//      }
// }