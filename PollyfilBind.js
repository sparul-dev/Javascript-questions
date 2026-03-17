let name = {
    firstName:"Parul",
    lastName: "Sharma",

}

let name2 = {
    firstName:"dewd",
}



// let printMyName =  printName.bind(name , "Wfwfwfw", "ertg");
// printMyName();

let printName = function(country, city){
    console.log(this.firstName + " " + this.lastName +" " + country +" "+ city);

}
//Pollyfill for bind
Function.prototype.myBind = function(...args){
    let obj = this;
    let params = args.slice(1);
    return function(...args2){
       
        obj.apply(args[0], [...params , ...args2]);
    }
}

let printMyName = printName.myBind(name, "india");
printMyName("delhi");


//Pollyfill for call


printName.call(name , "india", "delhi");


Function.prototype.myCall = function(...args){

    let obj = this;
    


    return obj(...args.slice(1));
}


printName.myCall(name ,"india", "country" );


let printName100 = function(country, city){
    console.log(this.firstName + " " + this.lastName +" " + country +" "+ city);

}

let fn = printName100.bind(name , "india", "delhi");
fn();
//Pollyfill for bind
Function.prototype.myBind = function(...args){

    return function(){
        let fn = this;

        let obj = args.slice(1);

        return fn.apply(obj, [...args]);



    }

}






