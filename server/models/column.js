const mongoose = require('mongoose')

const columnSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    board: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Board",
        required: true
    },
    position: {
        type: Number, 
        default: 0
    }
})

columnSchema.set('toJSON', {
    transform: (document, returnedObject) =>{
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})

module.exports = mongoose.model('Column', columnSchema)