// var a =1;
// let b= 2;
// {

//     //let and const are block scoped
//     var a =10;
//     let b= 100;
//     const c = 200;
//     console.log(a);
// console.log(b);

// }



// console.log(a);
// console.log(b);


// function x(){

//     for(let i =1; i<=5 ; i++){
//         setTimeout(function(){ // this is block scoped
//             console.log(i);
//         },i*100); 
//     }


// }



// function x(){

//     for(var i =1; i<=5 ; i++){
//         setTimeout(function(){
//             console.log(i);
//         },i*100); 
//     }


function x(){

    for(var i =1; i<=5 ; i++){
        var k= function y(i){
            setTimeout(function(){
                console.log(i);
            },i*100);

        }


       k(i);
      
       
    } 


}



x();

//func setTimeoutWIllRemember the referefnce of i
