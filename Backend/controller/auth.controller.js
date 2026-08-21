import jwt from 'jsonwebtoken';
import usermodel from '../model/User.model.js';   
import bcrypt from 'bcrypt';
import gentoken from '../config/token.js';         

 export const signup = async (req, res) => {  
    try {
        const { name, email, password } = req.body;
        const existemail = await usermodel.findOne({ email });

        if (existemail) {
            return res.status(400).json({
                message: "already registered"  
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "password must be greater than 6"
            });
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const user = await usermodel.create({
            name, email, password: hashpassword
        });

        const token = await gentoken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: "strict",
            secure: false
        });

        return res.status(200).json({
            message: "user created",
            user: { id: user._id, name: user.name, email: user.email } 
        });

    } catch (error) {
        console.log(error);   
        return res.status(500).json({ message: "server error" }); 
    }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await usermodel.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "user does not exist"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password); // ✅ fixed: user not usermodel

        if (!isMatch) {
            return res.status(400).json({
                message: "incorrect password"
            });
        }

        const token = await gentoken(user._id);   // ✅ you were missing this — login should also issue a token
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: "strict",
            secure: false
        });

        return res.status(200).json({
            message: "login successful",   // fixed the copy-paste message too — it said "user created"
            user: { id: user._id, name: user.name, email: user.email }
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "server error" });
    }
};


export const logout=async(req,res)=>{

    try{

        res.clearCookie("token");

        return res.status(200).json({
            message:"logout successfully"
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message:"check your logic"
        })
    }
}
