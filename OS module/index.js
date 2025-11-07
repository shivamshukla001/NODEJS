import Os from 'os';

console.log(Os.platform());
console.log(Os.arch());
console.log(Os.cpus());
console.log(Os.hostname());

console.log(Os.homedir());
console.log(Os.networkInterfaces());

console.log(Os.freemem());
console.log(Os.totalmem());
const useMemori = Os.totalmem() - Os.freemem();
console.log(`used memori is ${useMemori} and percentage is ${(useMemori / Os.totalmem()) * 100}%`);
