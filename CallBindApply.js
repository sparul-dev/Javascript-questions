// const obj = {
//     name: "Max",
//     greet: function() {
//       console.log(this.name);
//     }
//   };
  
//   const greetFn = obj.greet;

//   //You copied the function reference, not the object. becomes normal function call without any ref
//   greetFn(); // max


  //Q2

//   function greet() {
//     console.log(this.name);
//   }
  
//   const user = { name: "John" };
  
//   greet.call(user); //john






// Q3

// function introduce(city, country) {
//   console.log(this.name + " from " + city + ", " + country);
// }

// const person = { name: "Emma" };

// introduce.call(person, "Paris", "France"); // Emma, paris france
// introduce.apply(person, ["Paris", "France"]); // Emma, paris france


// // Q4


// introduce.apply(person, ["Delhi", "India"]);


// Q5

// function greet() {
//   console.log("Hello " + this.name);
// }

// const user = { name: "Alex" };

// const newGreet = greet.bind(user);

// newGreet();// hello alex

// Q6

// function multiply(a, b) {
//   return a * b;
// }

// const double = multiply.bind(null, 2);

// console.log(double(5));//10

// Q7

// const person = {
//   name: "Max",
//   sayName: function() {
//     console.log(this.name);
//   }
// };

// setTimeout(person.sayName, 1000);

// Q8

// const obj = {
//   name: "Sam",
//   greet: () => {
//     console.log(this.name);
//   }
// };

// obj.greet(); // window /nothing

// Q9

// function show() {
//   console.log(this.name);
// }

// const a = { name: "A" };
// const b = { name: "B" };

// const boundFn = show.bind(a);
// boundFn.call(b);


// Q10

// function Person(name) {
//   this.name = name;
// }

// const BoundPerson = Person.bind(null);

// const p = new BoundPerson("Max");

// console.log(p.name);


//Once a function is bound using bind,
// call() and apply() CANNOT change its this.


