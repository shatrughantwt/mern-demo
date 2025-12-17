import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongodb is successfull connected");
    } catch (error) {
        console.error("Mongodb is not connected")
        process.exit(1)
    }
};

export default connectDB;