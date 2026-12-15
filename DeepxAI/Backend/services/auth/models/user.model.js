import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({

    name: {
        type: String
    },
    firebaseUID: {
        type: String,
        unique: true
    },
    email: {
        type: String
    },
    avatar: {
        type: String
    }

}, {
    timestamps: true
})

const userModel = mongoose.model("user", userSchema);

export default userModel