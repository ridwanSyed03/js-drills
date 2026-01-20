const users = require('./Js_drill_4');

function groupUsersByLang(){
    let groupByLang={};

    try{
        if(!users||typeof users!=="object") {
            throw new Error("Invalid users data");
        }

        let languages=["golang","javascript","python"];

        return Object.entries(users).reduce((acc,[name,values])=>{
            let desgination=values.desgination.toLowerCase();
            let matchLang=languages.find(lang=>desgination.includes(lang));

            if(matchLang){
                if(!acc[matchLang]) acc[matchLang]=[];
                acc[matchLang].push(name);
            }

            return acc;
        },groupByLang);
    }
    catch(error){
        console.error("error is:",error.message);
        return {};
    }
}

console.log(groupUsersByLang());