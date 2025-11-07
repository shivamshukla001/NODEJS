import * as fs from 'fs/promises'


// Creating directory/folder
try {
    await fs.mkdir("c:\\reactjs2025\\courses\\index\\app.js" , { recursive: true });
    console.log('Directory created successfully')
} catch (error) {
    console.log(error)
}


// Read the content of directory/folder
try {
    const files = await fs.readdir("c:\\nodejs2026")
    for(const file of files) {
        console.log(file)
    }   
} catch (error) {
    console.log(error)
}

// remove folder/directory
// if we have to remove a directory or folder it should be empty

try {
    await fs.rmdir("c:\\nodejs2026\\courses")
    console.log("directory remove succesfully");
    
} catch (error) {
    console.log(error)
} 


// creating and writing a file
try {
    await fs.writeFile('README.md', "This is the forst readme file created using promise api of fs module")
} catch (error) {
    console.log(error)
}

//appending data to a file
try {
   await fs.appendFile('README.md', "\n this is the second line added to the readme file using append file method of promise api of fs module") 
} catch (error) {
    console.log(error)
}

//reading a file
try {
  const data =  await fs.readFile('README.md', 'utf8');
  console.log(data);
  
} catch (error) {
    console.log(error);
    
}

//copy a file
try {
    await fs.copyFile('README.md', "COPYREADME.md")
} catch (error) {
    console.log(error)
}

// get file  information

try {
    const info  = await fs.stat('README.md')
    // console.log(info);
    console.log(info.isFile());
    console.log(info.isDirectory());
} catch (error) {
    console.log(error)
}