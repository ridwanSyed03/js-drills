const arrayOfObjects= require('./Js_drill_3');

function hobbies(){
    let hobbiesByAge={};

    try{
        if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
            throw new Error("Input data is not an array");
        }
        if (arrayOfObjects.length===0) {
            throw new Error("Array is empty");
        }

        for(let person of arrayOfObjects){
            let age=person.age;
            if(!hobbiesByAge.hasOwnProperty(age)){
                hobbiesByAge[age]=[];
            }
            if(person.hasOwnProperty("hobbies")){
                hobbiesByAge[age].push(...person.hobbies)
            }
        }
    }
    catch(err){
        console.error("error is:",err.message);
        return {};
    }

    return hobbiesByAge;
}

let result=hobbies();

console.log(result);