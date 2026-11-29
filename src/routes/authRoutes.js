import { Router } from 'express';
import { registerUserSchema } from '../validations/authValidations.js';
import { celebrate } from 'celebrate';
import { registerUser } from '../controllers/authController.js';

const authRouter = Router();

authRouter.post('/auth/register', celebrate(registerUserSchema), registerUser);

export default authRouter;
