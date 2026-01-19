const arrayOfObjects= require('./Js_drill_3');

function printAges(){
    try{
        let ages=[];

        if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
            throw new Error("Input data is not an array");
        }
        if (arrayOfObjects.length===0) {
            throw new Error("Array is empty");
        }

        for(let person of arrayOfObjects){
            ages.push(person.age);
        }
    }
    catch(err){
        console.error("error is:",err.message);
        return [];
    }
}

console.log(ages);