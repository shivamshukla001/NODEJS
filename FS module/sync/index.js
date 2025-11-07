import * as fs from 'fs';

// createing directory/folder
fs.mkdirSync("c:\\javascript2026\\courses",{recursive:true});
console.log("directory created successfully");   

// removing directory/folder
fs.rmdirSync("c:\\javascript2026\\courses");
console.log("directory removed successfully");