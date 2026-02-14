const express = require('express')
const Workout = require('../Models/WorkoutModel')
const router = express.Router()
const {Signup, Login,  getWorkout, createWorkout, getWorkoutbyid, updatebyid, deletebyid } = require('../Controller/workoutController')

// router.get('/', async (req, res) => {
//   // res.json({ msg: "Welcome to the Jungle" })
//   try {
//     const getallWorkout = await Workout.find()
//     res.status(200).json(getallWorkout)
//   }
//   catch (error) {
//     res.status(400).json({ error: error.message })
//   }
// })


// router.post('/', async (req, res) => {
//   const { title, author } = req.body;
//   try {
//     const workout = await Workout.create({ title, author })
//     res.status(200).json(workout)
//   }
//   catch (error) {
//     res.status(400).json({ error: error.message })
//   }
// })

// router.get('/:id', async (req, res) => {
//   try {
//     const findbyId = await Workout.findOne()
//     res.status(200).json(findbyId)
//   } catch (error) {
//     res.status(400).json({ error: error.message })
//   }
//   // res.json({ msg: "Welcome to the" })
// })








router.post('/signup', Signup);
router.post('/login', Login);
router.get('/', getWorkout)
router.get('/:id', getWorkoutbyid)
router.post('/', createWorkout)
router.delete('/:id', deletebyid)
router.patch('/:id', updatebyid)

module.exports = router


  