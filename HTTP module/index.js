import http from 'http';

// creating server
const server = http.createServer( (req,res)=>{
    // console.log(req);
    // res.statusCode = 200;
    // res.statusMessage = "OK";
    
    // shortner for status (code message together)
    res.writeHead(200, {'Content-Type':'text/plain'});
    res.end("hello world");
} )

// listening to server
server.listen(8080, ()=>{
    console.log("server up");
})