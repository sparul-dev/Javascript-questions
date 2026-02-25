
"use strict"

function x (){
    // the value depends on strict(window) vs no strict mode(undefined) inside a function
    console.log(this);
}

x();

// the value of this keyword depends on how it is called
x(); // underined;
window.x(); //-> winodw


// the value of this always depends on how the function is called
const obj ={
    a : 10,
    x: function(){ // x is a method of function obj
        console.log(this);
    }
}

obj.x(); // the value becomes obj


const obj1 ={
    a : 10,
    x: function(){ // x is a method of function obj
        console.log("checking this now" ,this);
    }
}




obj1.x();//10


// call apply bind( sharing methods)

const obj2 = {
    a:100,}

obj1.x.call(obj2) // 100


const arrow = {
    a:10,
    x: ()=>{
        console.log(this); // window obj , arrow func dont have concept of this , it takes enclosing lexical context.
        //here it is wrapped inside the global space , even in strict mode
    }
}

arrow.x();

const lex = {
    a:100,
    x:function(){
        y: ()=>{
            console.log(this) // prints lexobj , act like arrow func is not there and then think of the answer
        }
    }

}

lex.x();

const lex2 = {

    a:900,
    x: ()=>{
        y:()=>{
            console.log(this); // window obj, global becomes lexical

        }
    }
}

const name= {
    firstname:"hey",
}

const printFullName = function(val, val2){
    console.log("this of call", this);
    console.log("this  is thje val", val , " for name" , this.firstname , " ", val2) ;
}

printFullName.call(name , 10,100);


printFullName.apply(name ,[10,100]); // only diff is we pass arguments inside an array

let printMyName = printFullName.bind(name , 10, 20);
console.log("printMyname" ,printMyName);
printMyName();

//gives u the copy ofd the method which can be invoked later






