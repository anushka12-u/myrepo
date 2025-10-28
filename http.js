const http=require('http')
const server=http.createServer((req,res)=>
{
    if(req.url=='/')
    {
        res.end("Welcome to our Home page")
        return 
    }
    if(req.url=='/about')
    {
        res.end('here is our short history')
        return
    }
    res.end(`
        <h1> oops!!</h1>
        <p> we cant seem to find page you are looking for</p>
        <a href="/">back home</a>
        `)
    // res.write("Welcome to our Home page")
    
})
server.listen((5000),() => {
  console.log("Server is running on port 5000...")});