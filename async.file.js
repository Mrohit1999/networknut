// import fs from "fs"

// const readFileData =  fs.readFile('text.txt', 'utf8',(err,data)=>{
//     if(err){
//         console.log(err)
//         return;
//     }
//     console.log(data);
// })

// export {
//     readFileData
// }


function reverseString(str){
    let reversed = ''
    for(let i = str.length -1;i >= 0; i--){
        reversed += str[i]
    }
    return reversed
}
console.log("String Reversed:",reverseString("Rohit"))