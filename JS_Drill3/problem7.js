const arrayOfObjects= require('./Js_drill_3');

function printNameEmail(){
   try{
    
    if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
        throw new Error("Input data is not an array");
    }
    if (arrayOfObjects.length===0) {
        throw new Error("Array is empty");
    }

    for(let person of arrayOfObjects){
        if(person.age==25){
            console.log(person.name+" "+person.email);
        }
    }
   }
   catch(err){
    console.error("error is:",err.message);
   }
}

printNameEmail();