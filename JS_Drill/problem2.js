const data = require('./JS_drill.js');

function findSalariesOfEachRole(){
    let salariesOfEachRole={};

    try{
        if (!data||typeof data!=="object") {
            throw new Error("Data is not an object");
        }
        if (!data.data||!Array.isArray(data.data)||data.data.length===0) {
            throw new Error("data.data is empty or not an array");
        }
        
        for(let person of data.data){
            let role=person["hr"][0];
            let salary=person["hr"][1];
            if(!salariesOfEachRole.hasOwnProperty(role)){
                salariesOfEachRole[role]=[];
            }
            salariesOfEachRole[role].push(salary);
        }
    }
    catch(err){
        console.error("error:",err.message);
        return {};
    }

    return salariesOfEachRole;
}


function findAvgSalaryOfEachRole(salariesOfEachRole){
    let avgSalaryOfEachRole={};

    for(let role in salariesOfEachRole){
        let sumSalary=0.0;

        for(let salary of salariesOfEachRole[role]){
            sumSalary+=parseFloat(salary.substring(1));
        }

        let avgSalary=sumSalary/(salariesOfEachRole[role].length);
        avgSalaryOfEachRole[role]=avgSalary;
    }

    return avgSalaryOfEachRole;
}

let salariesOfEachRole=findSalariesOfEachRole();
let result=findAvgSalaryOfEachRole(salariesOfEachRole);

console.log(result);