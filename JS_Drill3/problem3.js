const arrayOfObjects= require('./Js_drill_3');

function studentsInAustralia(){

    try{
        if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
            throw new Error("Input data is not an array");
        }
        if (arrayOfObjects.length===0) {
            throw new Error("Array is empty");
        }
        
        return arrayOfObjects.filter(person=>person.country==="Australia"&&person.isStudent===true);

    }
    catch(err){
        console.error("error is:",err.message);
        return [];
    }
}

let result=studentsInAustralia();

console.log(result);