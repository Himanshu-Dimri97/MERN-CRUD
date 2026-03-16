import User from "../models/User.js"

export const createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    }
    catch (error) {
        if (error.name == "ValidationError") {
            return res.status(400).json({ message: "Enter details" });
        }
        if (error.code == 11000) {
            return res.status(400).json({ message: "Email Already Exist" });
        }
        res.status(500).json({ message: "Internal Server Error" })
    }

}

export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
}
export const getUserByIdAndUpdate = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(user);
    }
    catch (error) {
        if (error.name == "ValidationError") {
            return res.status(400).json({ message: "Enter details" });
        }
        if (error.code == 11000) {
            return res.status(400).json({ message: "Email Already Exist" });
        }
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export const deleteUserById = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
}