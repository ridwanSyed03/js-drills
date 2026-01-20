const data = require('./JS_drill.js');

function getFullNames(){
    try{

        if (!data||typeof data!=="object") {
            throw new Error("Data is not an object");
        }
        if (!data.data||!Array.isArray(data.data)||data.data.length===0) {
            throw new Error("data.data is empty or not an array");
        }

        return data.data.map((person)=>person.name[0]+" "+person.name[1]);
    }
    catch(err){
        console.error("error is:",err.message);
        return {};
    }
}

console.log(getFullNames());