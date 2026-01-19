const users = require('./Js_drill_4');

function printGermanyUsers(){
    try{
        if(!users||typeof users!=="object") {
            throw new Error("Invalid users data");
        }
        
        for(let person in users){
            if(users[person].nationality=="Germany"){
                console.log(person);
            }
        }
    }
    catch(err){
        console.error("error is:",err.message);
    }
}

printGermanyUsers();