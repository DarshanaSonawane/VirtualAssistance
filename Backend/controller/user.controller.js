import uploadOnCloudinary from '../config/cloudinary.js';
import usermodel from '../model/User.model.js'

export const getCurrentUser = async (req, res) => {
  try {
    const user = await usermodel.findById(req.userId).select("-password");

    if (!user) {
      return res.status(400).json({
        message: "user not found"
      })
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({
      message: 'get user problem found'
    })
  }
}

export const updateAssistant = async (req, res) => {
  try {
    const { assistantName, imageUrl } = req.body;

    let assistantImage;

    if (req.file) {
      assistantImage = await uploadOnCloudinary(req.file.path);
    } else {
      assistantImage = imageUrl;
    }

    const user = await usermodel.findByIdAndUpdate(
      req.userId,
      { assistantName, assistantImage },
      { new: true }
    ).select("-password");

    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
    return res.status(400).json({
      message: "update assistant error"
    })
  }
}