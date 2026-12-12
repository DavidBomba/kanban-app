const mongoose = require('mongoose')

const boardSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    owner: {
        type: moongose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    members: [{
        type: moongose.Schema.Types.ObjectId,
        ref: 'User',
    }]
},
    { timestamps: true }
)

boardSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})

module.exports = moongose.model('Board', boardSchema)