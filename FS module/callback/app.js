const fs = require('fs');

fs.writeFileSync('example.txt', "this is an example text file. this is the second content");
console.log('File created successfully.');

fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});

fs.appendFile('example.txt', '\nThis is the appended content.', (err) => {
    if (err) throw err;
    console.log('Content appended successfully.');
});

fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});