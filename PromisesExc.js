//Promise.all() is a method in JavaScript that lets you run multiple promises in parallel and wait until all of them finish

const p1  = new Promise((resolve , reject)=>{



    resolve("p1");

}).catch(err => console.log(err));



const p2  = new Promise((resolve , reject)=>{



    resolve("p2");

}).catch(err => console.log(err));


const p3  = new Promise((resolve , reject)=>{

    resolve("p3");

}).catch(err => console.log(err));






const promises = [p1, p2, p3];

const executeInParaller = ()=>{
    return Promise.all(promises);
}

//executeInParaller().then((d)=> console.log(d)).catch(err => console.log(err));


//Polyfill for promise.all



const promiseAllPolyfill = ()=>{
   


    return new Promise((resolve, reject)=>{
        let completed =0;

        let arr = Array(promises.length).fill("");
        
        
        promises.forEach((curr, index)=>{

            curr.then((d) => { 
                completed ++;
                arr[index]= d 

                if(completed == promises.length){
                    resolve(arr);
                }
            }).catch(err=> reject(err));

           


        })

    }).catch(err=> console.log(err))
    
}

promiseAllPolyfill().then(data=>console.log(data));


//Execute promises in series 

async function executeInSeries(promises) {

    const arr = [];

    for(let fn of promises){
        const result = await fn;
        arr.push(result);
    }
}

executeInSeries(promises).then(d => console.log(d)).catch(err=> console.log(err));


///Promise allSettled


const p4  = new Promise((resolve , reject)=>{

    reject("p4");

})

promises.push(p4);

const settleAll = (promises)=>{
    return Promise.allSettled(promises);
}


settleAll(promises).then((data)=> console.log("settled" , data));


//Polyfill for all settled;


allSettledPolyfill = (promises)=>{

    let count = 0;
    let arr = Array(promises.length).fill("");

    return new Promise((resolve , reject)=>{

        promises.forEach((curr, index)=>{
            curr.then((data)=>{



                arr[index]= {
                    status: "fulfiiled",
                    value: data,
                }
                count++;

                if(count == promises.length){
                    resolve(arr);
                }
            }).catch((err)=>{

                arr[index]= {
                    status: "rejected",
                    value: err,
                }

                count++;

                if(count == promises.length){
                    resolve(arr);
                }

            })
        })

    })
}


allSettledPolyfill(promises).then(data => console.log("pollyfill" , data));



