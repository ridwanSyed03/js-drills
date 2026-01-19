const data = require('./JS_drill.js');

function getFullNames(){
    try{
        let fullNames=[];

        if (!data||typeof data!=="object") {
            throw new Error("Data is not an object");
        }
        if (!data.data||!Array.isArray(data.data)||data.data.length===0) {
            throw new Error("data.data is empty or not an array");
        }

        for(let person of data.data){
            let firstName=person.name[0];
            let lastName=person.name[1];
            
            fullNames.push(firstName+" "+lastName);
        }
    }
    catch(err){
        console.error("error is:",err.message);
        return {};
    }

    return fullNames;
}

console.log(getFullNames());