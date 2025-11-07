import {URL} from 'url';
const myURL = new URL('https://example.org:8000/path/name?query=string#hash');

console.log('href:', myURL.href);
console.log('origin:', myURL.origin);
console.log('protocol:', myURL.protocol);
console.log('username:', myURL.username);
console.log('password:', myURL.password);
console.log('host:', myURL.host);
console.log('hostname:', myURL.hostname);
console.log('port:', myURL.port);
console.log('pathname:', myURL.pathname);
console.log('search:', myURL.search);
console.log('hash:', myURL.hash);
console.log('hash:', myURL.searchParams);

 console.log(myURL.toJSON());
 console.log(myURL.toString());

