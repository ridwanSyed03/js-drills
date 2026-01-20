const arrayOfObjects= require('./Js_drill_3');

function firstHobby(){
    try{

        if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
            throw new Error("Input data is not an array");
        }
        if (arrayOfObjects.length===0) {
            throw new Error("Array is empty");
        }
        
        return arrayOfObjects.map(person=>person.hobbies[0]);
    }
    catch(err){
        console.error("error is:",err.message);
        return [];
    }
}

let result=firstHobby();

console.log(result);