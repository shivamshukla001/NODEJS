import http from 'http';
import fs from 'fs';

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        fs.readFile('./public/index.html', (err, data) => {
            if (err) throw err;
            res.writeHead(200, "Good", { 'Content-Type': "text/html" });
            res.end(data);
        })
    } else if (req.url === '/about') {
        fs.readFile('./public/about.html', (err, data) => {
            if (err) throw err;
            res.writeHead(200, "good", { 'Content-Type': 'text/html' })
            res.end(data);
        })
    } else if (req.url === '/contact') {
        fs.readFile('./public/contact.html', (err, data) => {
            if (err) throw err;
            res.writeHead(200, "OK", { 'content-type': 'text/html' });
            res.end(data);
        })
    }else{
        res.writeHead(404, "BAD", {'content-type':"text/html"});
         fs.readFile('./public/404page.html', (err,data)=>{
            if(err) throw err;
            res.end(data)
         })
    }
})

server.listen(4000, () => {
    console.log('Server is listening on port 4000');
})


