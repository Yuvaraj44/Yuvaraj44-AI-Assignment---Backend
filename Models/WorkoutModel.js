const mongoose = require('mongoose')

const Schema = mongoose.Schema

const workoutSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true,
    }
}, { TimeRanges: true })


module.exports = mongoose.model("workout", workoutSchema)