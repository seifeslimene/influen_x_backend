const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'ajoutez votre nom'],
        },
        lastname: {
            type: String,
            required: [true, 'ajoutez votre prénom'],
        },
        email: {
            type: String,
            required: [true, 'ajoutez votre email'],
            unique: true
        },
        password: {
            type: String,
            required: [true, 'ajoutez votre mot de passe'],
        },
        role: {
            type: String,
            enum: ['influenceur', 'annonceur', 'admin'],
            default: 'influenceur'
        },
        domain: {
            type: String,
           
        },
        gender: {
            type: String,
           
        },
        country: {
            type: String,
            
        },
        photo: {
            type: Buffer,
            
        },
        phone: {
            type: String,
           
        },
        dateOfBitrh: {
            type: Date,
           
        },
        description: {
            type: String,
            
        },
        linkinsta: {
            type: String,
            
        },
        linkfcb: {
            type: String,
           
        },
        linktik: {
            type: String,
           
        },
        linkyou: {
            type: String,
            
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('User', userSchema);
