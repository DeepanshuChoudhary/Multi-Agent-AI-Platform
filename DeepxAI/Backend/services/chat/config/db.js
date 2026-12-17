import mongoose from 'mongoose'

const connectDB = async() => {

    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Mongodb are connected successfully")
    }
    catch(err) {
        console.error("Chat mongodb error: ", err)
    }

}

export default connectDB