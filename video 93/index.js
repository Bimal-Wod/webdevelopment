import fsn from 'fs';
import path from 'path';
import fs from 'fs/promises';


const basepath = "C:\\Users\\Admin\\Downloads\\Sigma Web Development\\web-development\\video 93"

let files = await fs.readdir(basepath);
// console.log(files);

for (let item of files) {
    let ext = item.split('.')[item.split('.').length - 1];
    console.log(ext);
    if (item.split(".").length > 1 && ext != "js" && ext != "json") {

        if (fsn.existsSync(path.join(basepath, ext))) {
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item));
        }
        else {
            fs.mkdir(path.join(basepath, ext));
        }

    }
}