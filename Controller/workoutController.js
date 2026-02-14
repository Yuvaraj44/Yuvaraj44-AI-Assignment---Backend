const Workout = require('../Models/WorkoutModel')
const User = require('../Models/User');
const bcrypt = require('bcrypt');


//post a workout


const Signup = async (req, res) => {
  try {
    const { email, firstName, lastName, password } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Encrypt password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create inactive user
    const user = new User({
      email,
      firstName,
      lastName,
      password: hashedPassword,
      isActive: false
    });

    await user.save();

    res.status(201).json({
      message: 'Registration successful. Please activate your account via email.'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// LOGIN
const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: 'User not registered' });

    if (!user.isActive)
      return res.status(403).json({ message: 'Account not activated' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: 'Invalid credentials' });

    res.status(200).json({
      message: 'Login successful',
      user: {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

const createWorkout = async (req, res) => {
    const { name, lastname } = req.body;
    try {
        const workout = await Workout.create({ name, lastname })
        res.status(200).json(workout)
    }
    catch (error) {
        res.status(400).json({ error: error.message })
    }
}

//get a workout

const getWorkout = async (req, res) => {
    try {
        const getallWorkout = await Workout.find({}).sort({ createdAt: -1 })
        res.status(200).json(getallWorkout)
        console.log(getallWorkout, "workout")
    }
    catch (error) {
        res.status(400).json({ error: error.message })
    }
}


//get by id


const getWorkoutbyid = async (req, res) => {
    const { id } = req.params
    console.log(id)
    try {
        const findbyId = await Workout.findById(id)
        res.status(200).json(findbyId)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


//update a workout

const updatebyid = async (req, res) => {
    const { id } = req.params
    console.log(id)
    const { title, author } = req.body;
    try {
        const findbyId = await Workout.findByIdAndUpdate({ _id: id }, { title, author }, { new: true })
        res.status(200).json(findbyId)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

//Delete a workout


const deletebyid = async (req, res) => {
    const { id } = req.params
    try {
        const findbyId = await Workout.findByIdAndDelete({ _id: id })
        res.status(200).json(findbyId)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}



module.exports = {Signup, Login, getWorkout, createWorkout, getWorkoutbyid, updatebyid, deletebyid }

