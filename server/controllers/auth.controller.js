import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../config/token.js";

export const home = async (req, res) => {
    res.status(200).json({ message: "Welcome to the authentication API" });
    }

export const signUp = async (req, res) => {
    try {
        const { firstName, lastName, userName, email, password } = req.body;
        if (!firstName || !lastName || !userName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        let existUser = await User.findOne({ email: email });
        if (existUser) {
            return res.status(400).json({ message: "User already exist" });
        }

        const hassedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            firstName,
            lastName,
            userName,
            email,
            password: hassedPassword
        })

        let token;

        try {
            token = generateToken(user._id);
        } catch (error) {
            return res.status(500).json({ message: "Token generation failed", error: error.message });
        }
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(201).json({ message: "User created successfully", user });

    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
    }

export const login = async (req, res) => {
    try{
         const {email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        let existUser = await User.findOne({ email: email });
        if (!existUser) {
            return res.status(400).json({ message: "User not found" });
        }
        let isPasswordMatch = await bcrypt.compare(password, existUser.password);
        if(!isPasswordMatch){
            return res.status(400).json({ message: "Invalid password" });
        }
          let token;

        try {
            token = generateToken(existUser._id);
        } catch (error) {
            return res.status(500).json({ message: "Token generation failed", error: error.message });
        }
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        res.status(200).json({ message: "Login successful", user: existUser });

    }catch(error){
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
   
    }

    export const logout = async (req, res) => {
        try{
            res.clearCookie("token");
            res.status(200).json({ message: "Logout successful" });
        }catch(error){
            return res.status(500).json({ message: "Internal Server Error", error: error.message });
        }
    }