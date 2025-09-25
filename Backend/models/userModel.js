import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required : true,
        unique: true
    },
    phone:{
        type:Number,
        required: true
    },
    state:{
        type: String,
        required: true
    },
    salary:{
        type:Number,
        required: true
    }
},{timestamps:true})

const User = mongoose.model("User",userSchema)
export default User;

