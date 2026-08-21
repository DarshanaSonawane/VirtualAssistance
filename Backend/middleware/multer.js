import multer from 'multer'
const storage=multer.diskStorage({

    destination:(req,res,file,next)=>{
        next(null,"./public")

    },
    filename:(req,file,next)=>{
        next(null,file.originalname);

    }

})

const upload=multer({storage});

export default upload;
