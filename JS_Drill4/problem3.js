const users = require('./Js_drill_4');

function printMastersUsers(){
    try{
        if(!users||typeof users!=="object") {
            throw new Error("Invalid users data");
        }
        
        return Object.entries(users).filter(([_,value])=>value.qualification==="Masters").map(([key])=>key);
    }
    catch(err){
        console.log("error is:",err.message);
    }
}

let result=printMastersUsers();

console.log(result);