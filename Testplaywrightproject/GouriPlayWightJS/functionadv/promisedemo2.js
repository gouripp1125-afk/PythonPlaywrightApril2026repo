let mypromise=newpromise((resolve, reject) =>{
    let success=false
    if(success){
        resolve("Task has completed!!")
    }else{
        reject("task has failed")
    }
})

myPromise.then((result) =>{
    console.log(result);   
}).catch((error)=>{
    console.log(error);
})