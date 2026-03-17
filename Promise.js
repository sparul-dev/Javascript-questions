
//A Promise is an object representing the eventual completion or failure of an asynchronous operation.

// const promise = createOder();
// promise.then((str)=> console.log(str));


// function createOder (){

//     return new Promise((resolve, reject)=>{

//         setTimeout(()=>{
//             resolve("done");
//         },2000)

//     })
// }


////???


// Promise.resolve(10).then(x => x+1).then((x) => console.log(x));


////>>

// console.log("Start");

// Promise.resolve().then(() => {
//   console.log("Promise");
// });

// console.log("End");


///???

// Promise.resolve()
//   .then(() => {
//     throw new Error("Error");
//   })
//   .then(() => console.log("Then"))
//   .catch(() => console.log("Catch"));


///??

// Promise.resolve()
//   .then(() => {
//     throw "Error";
//   })
//   .catch(() => {
//     console.log("Caught");
//   })
//   .then(() => {
//     console.log("After");
//   });


////????

// Promise.resolve(1)
//   .then((x) => {
//     return {
//       then: function(resolve) {
//         resolve(100);
//       }
//     };
//   })
//   .then((x) => console.log(x));

/////???

//   Promise.resolve(1)
//   .then((val) => {
//     console.log(val);//1
//     return val + 1;
//   })
//   .then((val) => {
//     console.log(val);//2
//   })
//   .then((val) => {
//     console.log(val);//un
//     return Promise.resolve(3).then((val) => {
//       console.log(val);//3
//     });
//   })
//   .then((val) => {
//     console.log(val);//un
//     return Promise.reject(4);
//   })
//   .catch((val) => {
//     console.log(val);//4
//   })
//   .finally((val) => {
//     console.log(val);//un
//     return 10;
//   })
//   .then((val) => {
//     console.log(val);//10
//   });


//////////???

const obj = {
    dev: "bfe",
    a: function () {
      return this.dev; //bfe
    },
    b() {
      return this.dev; //bfe
    },
    c: () => {
      return this.dev; //undef
    },
    d: function () {
      return (() => {
        return this.dev;//bfe
      })();
    },
    e: function () {
      return this.b();//bfe
    },
    f: function () {
      return this.b;
    },
    g: function () {
      return this.c();//unde
    },
    h: function () {
      return this.c;
    },
    i: function () {
      return () => {
        return this.dev;//bfe
      };
    },
  };
  
  console.log(obj.a());
  console.log(obj.b());
  console.log(obj.c());
  console.log(obj.d());
  console.log(obj.e());
  console.log(obj.f()());
  console.log(obj.g());
  console.log(obj.h()());
  console.log(obj.i()());


/////???



console.log(1);
const promise = new Promise((resolve) => {
  console.log(2);
  resolve();
  console.log(3);
});

console.log(4);

promise
  .then(() => {
    console.log(5);
  })
  .then(() => {
    console.log(6);
  });

console.log(7);

setTimeout(() => {
  console.log(8);
}, 10);

setTimeout(() => {
  console.log(9);
}, 0);


//1 ,2, 3, 4,7,5,6,,9,8

//////???



// var a = 1;

// function func() {
//   a = 2;
//   console.log(a);
//   var a;
// }

// func();

// console.log(a);

// if (!("b" in window)) {
//   var b = 1;
// }

// console.log(b);