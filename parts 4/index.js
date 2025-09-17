import fs from "fs/promises"
import fsn from "fs"
import path from "path"

 let basepath ="C:\\Users\\gauta\\OneDrive\\Desktop\\Full stack\\pratice backend\\parts 4";
 let files = await fs.readdir(basepath)
 

 let extensions =[]
 for (const item of files) {
    let ext = item.split(".")[item.split(".").length -1]
    if (  item.split(".")[item.split(".").length >1]  ){
fs.rename(( path.join (basepath,ext)) &&ext !="js" && ext !="json" )
    }
    else{
        fs.mkdir(ext)
    }
    console.log(item);
    
    
 }