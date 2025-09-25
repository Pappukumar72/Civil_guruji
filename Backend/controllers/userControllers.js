import User from "../models/userModel.js";
import user from "../models/userModel.js"

const addUser = async (req, res) => {

    const {name, email, phone, state, salary} = req.body;

    if(!name || !email || !phone || !state || !salary){
        return res.json({
            success: false,
            message: "Missing Details"
        })
    }

    try {
        const existingEmail = await user.findOne({email});
        if(existingEmail){
            return res.json({
                success: false,
                message: "User Already Exists"
            })
        }

        const newUser = new user({
            name,
            email,
            phone,
            state,
            salary
        })

        await newUser.save();

        console.log("User Add Successfully")
        return res.status(200).json({
            success: true,
            message: "User Add Successfully"
        })
        
        
    } catch (error) {
        return res.json({
            success: false,
            message: `Add Catch error ${error}`
        })
    }

}


const readUser = async (req, res) => {
    try {
        const userdetails = await user.find();

        console.log("User Details Read Successfully")
        return res.status(200).json({
            success: true,
            message: "User Details Read Successfully",
            data: userdetails
        })
        
    } catch (error) {
        return res.json({
            success: false,
            message: `Read Catch error ${error}`
        })
    }
}

const readUpdateUser = async(req,res) => {
    try {
        const userId = req.params.id;
        const userdetails = await user.findOne({_id:userId});

        console.log("Update karne wala data mil gaya hai")
        return res.status(200).json({
            success: true,
            message: "Update User Data Get Successfully",
            data: userdetails, 
        })
        
    } catch (error) {
        return res.json({
            success: false,
            message: `Updata data Error ${error}`
        })
    }
}


const deleteUser = async (req, res) => {

    try {
        const userId = req.params.id;
        const deleteUser = await user.deleteOne({_id:userId})

        console.log("User Detail Delete Successfully")
        return res.status(200).json({
            success: true,
            message: "User Data Delete Successfully",
            data: deleteUser,
        })
        
    } catch (error) {
        return res.json({
            success: false,
            message: `User Couldn't be Delete ${error}`,
        })
    }
}


const updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const {name,email,phone,state,salary} = req.body
        const updateObj ={
            name,
            email,
            phone,
            state,
            salary
        }

        const updateData = await user.updateOne({_id:userId},updateObj)

        console.log("User Details Update Successfully")
        return res.status(200).json({
            success: true,
            message: "User Details Update Successfully",
            data: updateData
        })
        
    } catch (error) {
        return res.json({
            success: false,
            message: "User Couln't be Update"
        })
    }
}
export default addUser;
export { readUser, deleteUser, updateUser, readUpdateUser };
