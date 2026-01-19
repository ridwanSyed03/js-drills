const users = require('./Js_drill_4');

function interestedPlayingVideoGames(){
    try{
        if(!users||typeof users!=="object") {
            throw new Error("Invalid users data");
        }

        for(let person in users){
            let interested=users[person].interests[0].split(", ");
            if(interested.includes("Playing Video Games")){
                console.log(person);
            }
        }
    }
    catch(err){
        console.error("error is:",err.message);
    }
}

interestedPlayingVideoGames();