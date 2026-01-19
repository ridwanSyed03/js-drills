const users = require('./Js_drill_4');

function groupUsersByLang(){
    try{
        if(!users||typeof users!=="object") {
            throw new Error("Invalid users data");
        }

        let languages=["golang","javascript","python"];
        let groupByLang={};
        
        for(let person in users){
            let name=person;
            let desgination=users[person].desgination.toLowerCase();
            
            for(let lang of languages){
                if(desgination.includes(lang)){
                    if(!groupByLang.hasOwnProperty(lang)){
                        groupByLang[lang]=[];
                    }
                    groupByLang[lang].push(name);
                    break;
                }
            }
        }
    }
    catch(error){
        console.error("error is:",error.message);
        return {};
    }

    return groupByLang;
}

console.log(groupUsersByLang());