const asyncHandler = require('express-async-handler')

const Event = require('../models/eventModel')
//@desc Get events
//@route Get/api/events
//@access Private
const getEvents = asyncHandler(async (req, res) => {
    const event = await Event.find()

    res.status(200).json({ message: 'Get events' })

})

//@desc set events
//@route post/api/events
//@access Private
const setEvents = asyncHandler(async (req, res) => {
    if (!req.body.nom) {
        res.status(400)
        throw new Error('ajoute un nom')
    }
    if (!req.body.domaine) {
        res.status(400)
        throw new Error('ajoute un domaine')
    }
    if (!req.body.lieu) {
        res.status(400)
        throw new Error('ajoute un lieu')
    }
    if (!req.body.nbparticipants) {
        res.status(400)
        throw new Error('ajoute un nbparticipants')
    }
    if (!req.body.organisateur) {
        res.status(400)
        throw new Error('ajoute un organisateur')
    }

    const event = await Event.create({
        nom: req.body.nom,
        domaine: req.body.domaine,
        lieu: req.body.lieu,
        date: req.body.date,
        nbparticipants: req.body.nbparticipants,
        organisateur: req.body.organisateur,
    })

    res.status(200).json({ message: 'Set event' })

})
//@desc Update events
//@route put/api/events/:id
//@access Private
const updateEvents = asyncHandler(async (req, res) => {
    res.status(200).json({ message: 'Update event ${req.params.id }' })
})

//@desc delete events
//@route delete/api/events/:id
//@access Private
const deleteEvents = asyncHandler(async (req, res) => {
    res.status(200).json({ message: 'Delete event ${req.params.id }' })

})




module.exports = {
    getEvents,
    setEvents,
    updateEvents,
    deleteEvents,

}