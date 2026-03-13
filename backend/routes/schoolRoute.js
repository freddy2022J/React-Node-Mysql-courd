const express = require('express');
const SchoolController = require('../controllers/schoolController');
const router = express.Router();
const upload = require('../multer');
// const auth = require('../middleware/auth');


router.post('/registerSchool', upload.single('images'), SchoolController.register);
router.get('/allSchool',SchoolController.all);
router.get('/oneSchool/:id', SchoolController.oneSchool);
router.put('/updateSchool/:id',upload.single('images'), SchoolController.updateSchool);
router.delete('/deleteSchool/:id', SchoolController.deleteSchool);


module.exports = router;
