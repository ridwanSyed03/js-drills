const arrayOfObjects= require('./Js_drill_3');

function logCityAndCountry(){
    try{

        if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
            throw new Error("Input data is not an array");
        }
        if (arrayOfObjects.length===0) {
            throw new Error("Array is empty");
        }
        
        for(let person of arrayOfObjects){
            console.log(person.city+" "+person.country);
        }
    }
    catch(err){
        console.error("error is:",err.message);
    }
}

logCityAndCountry();