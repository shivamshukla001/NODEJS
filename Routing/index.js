import http from 'http';

const server = http.createServer((req, res) => {
    const url = req.url;
    // console.log(url);
    if (url === '/') {
        res.end('Welcome to the Home Page');

    }
    else if (url === '/about') {
        res.end('Welcome to the About Page');
    }
    else if (url === '/contact') {
        res.end('Welcome to the Contact Page');
    }
    else {
        res.end('404 Page Not Found');
    }

});

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});