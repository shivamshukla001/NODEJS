import path from 'path';

console.log(path.basename("c://nodejs//app.js"));
console.log(path.basename("c://nodejs//app.js", ".js"));

console.log(path.dirname("c://nodejs//courses//app.js"));

console.log(path.extname("c://nodejs//courses//app.js"));

console.log(path.join("c:", "shivam-webdev", "dataStructure", "courses", "redux-toolkit"));
// go upper level or we can say parent level
console.log(path.join("c:", "shivam-webdev", "dataStructure", "courses", "redux-toolkit", ".."));

console.log(path.join("c:", "shivam-webdev", "dataStructure", "courses", "redux-toolkit", "..", "mongodb")); 
console.log(path.join("c:", "shivam-webdev", "dataStructure", "courses", "redux-toolkit", "..", "..")); 

console.log(path.parse("c://nodejs//courses//app.js"));

