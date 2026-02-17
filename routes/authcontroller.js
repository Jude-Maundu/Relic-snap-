import express from 'express';

import {register, login} from '../controllers/authController.js';
import { uploadProfile } from '../middlewares/upload.js';

const router = express.Router();

router.post('/register', uploadProfile.single('profilePicture'), register);
router.post('/login', login);

export default router;