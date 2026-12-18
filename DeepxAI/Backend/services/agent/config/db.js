import mongoose from 'mongoose';

const connectDB = async() => {

    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Mongodb connected successfully")
    }
    catch(error) {
        console.error("Mongodb connection have error : ", error)
    }

}

export default connectDB