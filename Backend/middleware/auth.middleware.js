
import jwt from 'jsonwebtoken';
const isAuth = async (req, res, next) => {

    try{
        const token=req.cookies.token;

        if(!token){
            return res.status(401).json({
                message:"token not found"
            })
        }

        const verfiytoken = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.userId = verfiytoken.userId;

        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            message: "invalid or expired token"
        });
    }


}

export default isAuth;
