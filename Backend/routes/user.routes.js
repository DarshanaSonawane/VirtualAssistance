import express from  'express';

import { getCurrentUser, updateAssistant } from '../controller/user.controller.js';
import isAuth from '../middleware/auth.middleware.js';
import upload from '../middleware/multer.js';

const userrouter=express.Router();

userrouter.get("/current", isAuth, getCurrentUser);
userrouter.post("/update", isAuth, upload.single("assistantImage"), updateAssistant)
export default userrouter;