// How do closures prevent variable garbage collection?

// What is event loop?


// function outer() {
//     let count = 0;
//     return function inner() {
//       count++;
//       console.log(count);
//     };
// }
  
//   const counter = outer();
//   counter();
//   counter();
//   counter();


////
//   function createUser(name) {
//     return function() {
//       console.log(name);
//     };
//   }
  
//   const user = createUser("Max");
//   user();


///////////////////////////////////



// console.log(a);

// var a = 10;

// function a() {}

// console.log(a);



// var a = 10;
// function test() {
//   console.log(a); 
//   var a = 20;
// }

// test();


// function outer() {
//     let a = 10;
  
//     return function() {
//       console.log(a);
//     };
// }
  

// let a = 20;
// const fn = outer();
// fn();


////////


// console.log([] == false);



// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("Promise");
// });

// console.log("End");


// function test() {
//     console.log(a);
//     var a = 1;
//     console.log(a);
//   }
  
//   test();


/////////////////////////////////


// function test() {
//     console.log(a);
  
//     var a = 10;
  
//     function a() {}
  
//     console.log(a);
//   }
  
//   test();


////////////////////////////////


// function test(a) {
//     console.log(a);
//     var a = 20;
//     console.log(a);
// }
  
//   test(5);


///////////????/////

//did not understand
// for (var i = 0; i < 3; i++) {
//     setTimeout((i)=>{
//       console.log(i);
//     }, 1000);
//}

// The callback function has its own parameter i,
// but you never passed anything to it.



// var a = 1;

// function outer() {
//   console.log(a);

//   var a = 2;

//   function inner() {
//     console.log(a);
//   }

//   inner();
// }

// outer();

//>>>????

// function x() {
//     for (var i = 1; i <= 3; i++) {
//       setTimeout(function() {
//         console.log(i);
//       }, i * 1000);
//     }
// }
  
//   x();


  //???????


//   const obj = {
//     value: 10,
//     method: function() {
//       setTimeout(function() {
//         console.log(this.value);
//       }, 0);
//     }
//   };
  
//   obj.method();


/////??????


//   const obj = {
//     value: 10,
//     method: function() {
    
//       setTimeout(()=>{
//         console.log(this.value);
//       }, 0);
//     }
//   };
  
//   obj.method();


//////>???



// Promise.resolve(1)
//   .then((x) => x + 1)
//   .then((x) => {
//     throw new Error("Error");
//   })
//   .then((x) => console.log(x))
//   .catch((err) => console.log("Caught"))
//   .then(() => console.log("After catch"));


///????/

// var a = 10;

// function test() {
//   console.log(a);
//   let a = 20;
// }

// test();


//>>>???


// console.log(0 == '0');
// console.log(0 === '0');
// console.log(false == '0');
// console.log(false === '0');

// ✅ Difference
// == → Loose equality

// Performs type coercion

// Converts values before comparing

// === → Strict equality

// No type conversion


///????????


// let count = 0;

// (function() {
//   if (count === 0) {
//     let count = 1;
//     console.log(count);
//   }
//   console.log(count);
// })();




  