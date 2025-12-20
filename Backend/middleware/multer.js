// Multer is used for handling file uploads in Node.js/Express
import multer from 'multer'
//diskStorage → saves files on server
//memoryStorage → keeps files in RAM

const storage = multer.diskStorage({
    filename:function(req,file,callback){
        callback(null,file.originalname);
    }
})

const upload = multer({storage});

export default upload;