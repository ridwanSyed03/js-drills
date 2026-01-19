const users = require('./Js_drill_4');

function printMastersUsers(){
    try{
        if(!users||typeof users!=="object") {
            throw new Error("Invalid users data");
        }
        
        for(let person in users){
            if(users[person].qualification=="Masters"){
                console.log(person);
            }
        }
    }
    catch(err){
        console.log("error is:",err.message);
    }
}

printMastersUsers();