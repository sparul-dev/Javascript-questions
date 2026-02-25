// Currying transforms a function with multiple arguments into a
//  sequence of functions taking one argument at a time.

function multiply(x ,y){

    console.log(x*y);


}

let multiplyByTwo = multiply.bind(this, 2);
multiplyByTwo(3); //6



//or in ways of function closure


// function multiply(x){
//     return function(y){
//         console.log(x*y);
//     }
// }


// let multiplyByTwo1 = multiply(2);

// multiplyByTwo1(4);//8


// Famous INTERVIEW QUESTIONS


function sum(...args) {

   
    let total =0;

    for(let val of args){

        total+= val;

    }   

    console.log("total" , total);

}

// function sum1(x){
//     return function(y){
//         return function(z){
//             return console.log(x*y*z);
//         }
//     }
// }


// sum(1)(2)(3)();


function outer(fn){

    console.log("returning outer");

    return function dfs(...args){


        return function(...next){
            console.log("next called", next);

            if(next.length==0) {
                console.log("here");
                fn(...args);
            }

            else {
                console.log("returning dfs");
                return dfs(...next, ...args);
            }
        }

    }
}


const advancedSum = outer(sum);


function sum1(a){

    return function(b){

        if(b!==undefined) return sum1(a+b);
       else  console.log("A" ,a);


    }

}




sum1(1)(2)(3)();

// multiply(1)(2)(3);

function mul(a){

    return function(b){

        if(b!=undefined)return mul(b* a);
        else console.log(a);

    }

}

mul(1)(2)(3)(4)();

function mul1(a, b, c) {

    console.log( a* b *c);
}




function currying(fn){

    return function curred(...args){


        if(args.length === fn.length){
            return fn(...args);

        }

        else {
            return function(...next){
      
                {

                    return curred( ...next, ...args);
                }
        }   }
    }

}

let curry = currying(mul1);
curry(2)(5)(10);

//2 -> fun(n) -> curr(2, n)
//5   5 -> curr(5,2) -> fun(n)-> curr(n, 5, 2)
//10 -> 10 -> curr(10, 5, 2) ->  


// function add(a) {
//     return function(b) {
//       return a + b;
//     }
//   }
  
//   const add5 = add(5);
//   console.log(add5(10));//15


//   //function (b) -> 5+ b
