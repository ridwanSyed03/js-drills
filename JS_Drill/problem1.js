const data = require('./JS_drill.js');

function groupPeopleBasedOnRole(){
    try{
        let groupedData = {};

        if (!data||typeof data!=="object") {
            throw new Error("Data is not an object");
        }
        if (!data.data||!Array.isArray(data.data)||data.data.length===0) {
            throw new Error("data.data is empty or not an array");
        }
        
        for(let person of data.data){
            let role=person['hr'][0];
            
            if(!groupedData.hasOwnProperty(person['hr'][0])){
                groupedData[role]=[];
            }
            groupedData[role].push(person["name"][0]);
        }
    }
    catch(err){
        console.error(err.message);
        return {};
    }

    return groupedData;
}

let result=groupPeopleBasedOnRole();

console.log(result);