const {readFileSync,writeFileSync}=require('fs')
console.log("start")
const first=readFileSync('./content/text.txt','utf-8')
console.log(first)
writeFileSync(
    './content/result-sync.txt',
    `Here is the result : ${first}\n`,
    {flag:'a'}
)
console.log("done with task")
console.log("Starting new task")