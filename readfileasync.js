const {readFile,writeFile}=require('fs')
console.log("before")
readFile('./content/first.txt','utf-8',(err,result)=>
{
    if (err) {
        console.log(err)
        return
    }
    console.log(result)
    const first=result;
    readFile('./content/second.txt','utf-8',(err,result)=>
    {
        if(err){
            console.log(err)
        }
        const second=result
        writeFile('./content/writefileasync.txt',
            `Here is the result :${first},${second}`,
            (err,result)=>
            {
                if(err)
                {
                    console.log(err)
                    return
                }
                console.log("done with task")
            }
        )
    })
})
console.log("end")