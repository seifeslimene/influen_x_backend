const express = require('express')
const router = express.Router()
const{getEvents,setEvents,
    updateEvents,
deleteEvents,} = require('../controllers/eventControllers')

router.route('/').get(getEvents).post(setEvents)
router.route('/:id').put(updateEvents).delete(deleteEvents)

router.put('/:id',updateEvents)
router.delete('/:id',deleteEvents)

module.exports = router