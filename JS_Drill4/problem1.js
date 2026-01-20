const users = require('./Js_drill_4');

function interestedPlayingVideoGames(){
    try{
        if(!users||typeof users!=="object") {
            throw new Error("Invalid users data");
        }

        return Object.entries(users).filter(([_,value])=>{
            return (value.interests?.[0]||"").split(", ").map((item)=>item.trim()).includes("Playing Video Games")
        }).map(([key])=>key);
    }
    catch(err){
        console.error("error is:",err.message);
    }
}

let result=interestedPlayingVideoGames();

console.log(result);