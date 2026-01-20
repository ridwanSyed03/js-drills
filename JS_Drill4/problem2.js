const users = require('./Js_drill_4');

function printGermanyUsers(){
    try{
        if(!users||typeof users!=="object") {
            throw new Error("Invalid users data");
        }

        return Object.entries(users).filter(([_,value])=>value.nationality==="Germany").map(([key])=>key);
    }
    catch(err){
        console.error("error is:",err.message);
    }
}

let result=printGermanyUsers();

console.log(result);