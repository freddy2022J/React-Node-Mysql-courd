const School = require('../models/schoolModel');

exports.register= async (req,res)=>{
    try{
    const {name, location, phone}= req.body;
    const images = req.file? req.file.filename : null;
    
    await School.registerSchool(name, location, phone, images);
    res.status(201).json({message: 'School registered successfully'});
    }
    catch(err){
        res.status(500).json({message: 'Error registering school', error: err.message});
    }
}

exports.all= async (req,res)=>{
    try{
     const schools= await School.allSchool();
     res.status(200).json(schools);
    }
    catch(err){
        res.status(500).json({message: 'Error fetching schools', error: err.message});
    }

}
exports.oneSchool= async(req,res)=>{
    try{
    const {id}= req.params;
    const [school]= await School.getSchool(id);
   if (!school || school.length === 0) {
            return res.status(404).json({ message: 'School not found' });
        }
    res.status(201).json(school);
    }
    catch(err){
        res.status(500).json({message: 'Error fetching school', error: err.message});
    }
}
exports.updateSchool= async(req,res)=>{
    try{
     const {id}= req.params;
     const images = req.file? req.file.filename : null;
     const {name, location, phone} = req.body;
     await School.updateSchool(id, name, location, phone, images);
     res.status(200).json({message: 'School updated successfully'});
    }
    catch(err){
        res.status(500).json({message: 'Error updating school', error: err.message});
    }
}
exports.deleteSchool= async(req,res)=>{
    try{
     const {id}= req.params;
     await School.deleteSchool(id);
     res.status(201).json({message: 'School deleted successfully'});
    }
    catch(err){
        res.status(500).json({message: 'Error deleting school', error: err.message});
    }
}