const arrayOfObjects= require('./Js_drill_3');

function studentsInAustralia(){
    let students=[];

    try{
        if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
            throw new Error("Input data is not an array");
        }
        if (arrayOfObjects.length===0) {
            throw new Error("Array is empty");
        }
        
        for(let person of arrayOfObjects){
            if(person.isStudent===true&&person.country=="Australia"){
                students.push(person.name);
            }
        }
    }
    catch(err){
        console.error("error is:",err.message);
        return [];
    }

    return students;
}

let result=studentsInAustralia();

console.log(result);