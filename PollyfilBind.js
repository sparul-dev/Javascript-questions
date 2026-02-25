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







