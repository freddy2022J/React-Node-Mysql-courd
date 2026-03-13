const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const generateToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
};

exports.register = async (req,res)=>{
    try{
        const { name, email, password } = req.body;
         const existingUser = await User.FindByEmail(email);

    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }
        const hashedP = await bcrypt.hash(password,10);
        await User.createUser(name, email, hashedP);
        res.status(201).json({message: 'User registered successfully'});
    }

    catch(err){
      res.status(500).json({message: 'Error registering user', error: err.message});
    }
}

exports.login = async (req,res)=>{
    const {email, password} = req.body;
try{
    const user = await User.FindByEmail(email);
    if(!user ) return res.status(400).json ({ message: "Invalid credentials" });
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({ message: "Wrong password " });
    
    const token = generateToken({ userId: user.id });
    res.status(200).json ({ message: "login successful",
        token: token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    })

}
 catch(err){
    res.status(500).json({message: 'Error logging in', error: err.message});
 }
}
