const arrayOfObjects= require('./Js_drill_3');

function printNameEmail(){
   try{
    
    if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
        throw new Error("Input data is not an array");
    }
    if (arrayOfObjects.length===0) {
        throw new Error("Array is empty");
    }

    return arrayOfObjects.filter(person=>person.age===25).map((person)=>({
        "name":person.name,
        "email":person.email
    }));
    
   }
   catch(err){
    console.error("error is:",err.message);
   }
}

let result=printNameEmail();

console.log(result);