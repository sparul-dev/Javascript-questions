

const getData = ()=>{
    console.log("fetching data..");
}


function debounce(fn, delay){

    let timer ;


    return function(){

        let context = this,
         args = arguments;

        clearTimeout(timer);  //clearing if trigegr from previous delay , since now we have updated val

        timer = setTimeout(()=>{
            fn.apply(context , args);
        },delay);

        return timer;
    }
}


const betterFunction = debounce(getData, 2000);