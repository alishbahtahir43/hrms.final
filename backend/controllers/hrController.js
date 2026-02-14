import User from "../models/User.js";
import bcrypt from "bcryptjs";

const registerHR = async (req, res) => {
    try {
        const { name, email, password, profileImage } = req.body;
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ success: false, error: "User already registered" });
        }

        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            email,
            password: hashPassword,
            role: "hr",
            profileImage
        });
        await newUser.save();
        return res.status(200).json({ success: true, message: "HR Registered Successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error" });
    }
}

const getHRs = async (req, res) => {
    try {
        const hrs = await User.find({ role: "hr" }).select("-password");
        return res.status(200).json({ success: true, hrs });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error" });
    }
}

const getHR = async (req, res) => {
    try {
        const { id } = req.params;
        const hr = await User.findById(id).select("-password");
        if (!hr) {
            return res.status(404).json({ success: false, error: "HR not found" });
        }
        return res.status(200).json({ success: true, hr });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error" });
    }
}

const updateHR = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, role } = req.body;
        const hr = await User.findByIdAndUpdate(id, { name, email, role }, { new: true });
        return res.status(200).json({ success: true, hr });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error" });
    }
}

const deleteHR = async (req, res) => {
    try {
        const { id } = req.params;
        const hr = await User.findByIdAndDelete(id);
        return res.status(200).json({ success: true, hr });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error" });
    }
}

export { registerHR, getHRs, getHR, updateHR, deleteHR };
