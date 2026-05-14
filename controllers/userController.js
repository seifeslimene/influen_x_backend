const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const asyncHandler = require('express-async-handler')
const User = require('../models/userModel')
const axios = require('axios');

//@desc register new user
//@route post/api/users
//@access public
const registerUser = asyncHandler(async (req, res) => {
    const { name, lastname, email, password, role } = req.body

    if (!name || !lastname || !email || !password || !role) {
        res.status(400)
        throw new Error('ajout tous les elements')

    }
    //check if user exists
    const userExists = await User.findOne({ email })
    if (userExists) {
        res.status(400)
        throw new Error(' utilisateur deja ajouté')
    }

    //hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    //create user
    const user = await User.create({
        name,
        lastname,
        email,
        role,
        password: hashedPassword

    })
    if (user) {
        res.status(201).json({
            _id: user.id,
            name: user.name,
            lastname: user.lastname,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        })
    } else {
        res.status(400)
        throw new Error('données utilisateur invalides')
    }

})



//@desc authenticate a user
//@route post/api/users
//@access public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body

    //check for email
    const user = await User.findOne({ email })
    if (user && (await bcrypt.compare(password, user.password))) {
        res.json({
            _id: user.id,
            name: user.name,
            lastname: user.lastname,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),

        })
    } else {
        res.status(400)
        throw new Error(' email ou mot de passe incorrect')
    }
})


//@desc get a user
//@route get/api/users
//@access public
const getUserById = asyncHandler(async (req, res) => {
    const { id } = req.query

    //check users
    const user = await User.findById(id)
    if (user) {
        res.json({
            _id: user.id,
            name: user.name,
            lastname: user.lastname,
            email: user.email,
            role: user.role,

        })
    } else {
        res.status(400)
        throw new Error(' utilisateur ne pas exist ')
    }
})

//@desc Get user data
//@route get/api/me
//@access PRIVATE
const getMe = asyncHandler(async (req, res) => {
    const { _id, name, lastname, email, role } = await User.findById(req.user.id)
    res.status(200).json({
        id: _id,
        name,
        lastname,
        email,
        role,
    })
})
// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    })
}

//@desc Update user profile
//@route put/api/users/:id
//@access PRIVATE
const updateUser = asyncHandler(async (req, res) => {
    const { id, name, lastname, email, domain, country, dateOfBitrh, photo, phone, description } = req.body;


    // Find the user by ID
    const user = await User.findById(id);
    if (!user) {
        return res.status(404).json({ message: "utilisateur ne pas exist" });
    }

    // Update the user
    const updatedUser = await User.findOneAndUpdate({ _id: id }, { name, lastname, email, domain, country, dateOfBitrh, photo, phone, description }, { new: true });


    return res.json(updatedUser);
});



//@desc Update password user
//@route put/api/users/update-password
//@access PRIVATE
const updatePassworduser = asyncHandler(async (req, res) => {
    const { id, password, password1, password2 } = req.body;

    // Find the user by ID
    const user = await User.findById(id);
    if (!user) {
        return res.status(404).json({ message: "utilisateur ne pas exist" });
    }

    // Check if the old password matches
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).json({ message: "mot de passe incorrect" });
    }

    // Check if the new password and confirmation match
    if (password1 !== password2) {
        return res.status(400).json({ message: "Le nouveau mot de passe et la confirmation ne correspondent pas" });
    }

    //hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password1, salt)

    // Update the user's password
    // user.password = password1;
    user.password = hashedPassword;
    await user.save();

    return res.json({ message: "Mot de passe mis à jour avec succès" });
});


//@desc Update linksocialmedia
//@route put/api/users/updateSoc
//@access PRIVATE
const updateSoc = asyncHandler(async (req, res) => {
    const { id, linkinsta, linkfcb, linktik, linkyou} = req.body;


    // Find the user by ID
    const user = await User.findById(id);
    if (!user) {
        return res.status(404).json({ message: "utilisateur ne pas exist" });
    }

    // Update LINK social media
    const updateSoc = await User.findOneAndUpdate({ _id: id }, { id, linkinsta, linkfcb, linktik, linkyou }, { new: true });


    return res.json(updateSoc);
});

// Get Facebook data (use FB_PAGE_ACCESS_TOKEN from env only)
const scrapefacebook = asyncHandler(async (req, res) => {
    try {
      const { pageUrl } = req.body;
      const accessToken = process.env.FB_PAGE_ACCESS_TOKEN;
      if (!accessToken) {
        res.status(400);
        throw new Error('Missing FB_PAGE_ACCESS_TOKEN');
      }
      const pageId = pageUrl.split('/').pop(); // get the page ID from the URL
  
      // make a request to the Facebook Graph API to get the followers count
      const response = await axios.get(`https://graph.facebook.com/v14.0/${pageId}?fields=fan_count&access_token=${accessToken}`);
      
      const followersCount = response.data.fan_count;
      res.status(200).json({ followersCount });
    } catch (error) {
      console.error('Error retrieving Facebook data:', error);
      res.status(500).json({ message: 'Error retrieving Facebook data' });
    }
  });
  
  
  

 


module.exports = {
    registerUser,
    loginUser,
    getUserById,
    getMe,
    updateUser,
    updatePassworduser,
    updateSoc,
    scrapefacebook,
    
}