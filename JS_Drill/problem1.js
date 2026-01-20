const data = require('./JS_drill.js');

function groupPeopleBasedOnRole(){
    let groupedData = {};

    try{

        if (!data||typeof data!=="object") {
            throw new Error("Data is not an object");
        }
        if (!data.data||!Array.isArray(data.data)||data.data.length===0) {
            throw new Error("data.data is empty or not an array");
        }

        return data.data.reduce((acc,curr)=>{
            let role=curr?.hr[0];
            let name=curr?.name[0];

            if(!role||!name) return acc;

            if(!acc[role]) acc[role]=[];
            acc[role].push(name);

            return acc;
        },groupedData);
    }
    catch(err){
        console.error(err.message);
        return {};
    }
}

let result=groupPeopleBasedOnRole();
console.log(result);