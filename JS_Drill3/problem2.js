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

        return arrayOfObjects.reduce((acc,curr)=>{
            let age=curr.age;
            if(!acc[age]) acc[age]=[];
            if(curr.hasOwnProperty("hobbies")) acc[age].push(...curr.hobbies);

            return acc;
        },hobbiesByAge);
    }
    catch(err){
        console.error("error is:",err.message);
        return {};
    }
}

let result=hobbies();

console.log(result);