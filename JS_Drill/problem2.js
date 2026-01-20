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

        return data.data.reduce((acc,curr)=>{
            let role=curr?.hr[0];
            let salary=curr?.hr[1];

            if(!acc[role]) acc[role]=[];
            acc[role].push(salary);

            return acc;
        },salariesOfEachRole)
    }
    catch(err){
        console.error("error:",err.message);
        return {};
    }
}


function findAvgSalaryOfEachRole(salariesOfEachRole){
    let avgSalaryOfEachRole={};

    return Object.entries(salariesOfEachRole).map(([role,salaries])=>{
        let totalSum=salaries.reduce((acc,curr)=>acc=acc+parseFloat(curr.substring(1)),0);
        console.log(totalSum);
        let avgSalary=totalSum/salaries.length;

        return{
            role,
            avgSalary
        }
    });
}

let salariesOfEachRole=findSalariesOfEachRole();
let result=findAvgSalaryOfEachRole(salariesOfEachRole);

console.log(result);