import express from  'express';
import { signup,login,logout } from '../controller/auth.controller.js';

const authrouter=express.Router();

authrouter.post("/register",signup);
authrouter.post("/login",login);
authrouter.get("/logout",logout);


export default authrouter;