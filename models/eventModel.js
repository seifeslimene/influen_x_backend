const mongoose = require('mongoose');

const eventSchema = mongoose.Schema(
    {
        nom: {
            type: String,
            required: [true, 'Please add a nom value'],
        },
        domaine: {
            type: String,
            required: [true, 'Please add a domaine value'],
        },
        lieu: {
            type: String,
            required: [true, 'Please add a lieu value'],
        },
        date: {
            type: Date,
            required: [true, 'Please add a date value'],
        },
        nbparticipants: {
            type: Number,
            required: [true, 'Please add an nbparticipants value'],
        },
        organisateur: {
            type: String,
            required: [true, 'Please add an organisateur value'],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Event', eventSchema);