import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name : {
        type : String,
        require : true
    },
    phone : {
        type : Number,
        require : true
    },
    email : {
        type : String,
        require : true
    },
    password : {
        type : String,
        require : true
    },
    image : {
        type : String,
    }
    // createdAt : moment().format('LTS'),

    // updatedAt : moment().format('LTS')
})

const userModel = mongoose.model('userData', userSchema)

export default userModel;