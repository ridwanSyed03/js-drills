const arrayOfObjects= require('./Js_drill_3');

function printNameEmail(){
    try{
        if (!arrayOfObjects||!Array.isArray(arrayOfObjects)) {
            throw new Error("Input data is not an array");
        }
        if (arrayOfObjects.length<3) {
            throw new Error("Array is not of size 3");
        }
        
        let name=arrayOfObjects[2].name;
        let city=arrayOfObjects[2].city;
        
        console.log("name of person is:"+name+" and city is:"+city);
    }
    catch(err){
        console.error("error is:",err);
    }
}

printNameEmail();