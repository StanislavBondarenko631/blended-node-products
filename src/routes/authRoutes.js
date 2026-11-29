import { Router } from 'express';
import {
  loginUserSchema,
  registerUserSchema,
} from '../validations/authValidations.js';
import { celebrate } from 'celebrate';
import {
  loginUser,
  logoutUser,
  refreshSession,
  registerUser,
} from '../controllers/authController.js';

const authRouter = Router();

authRouter.post('/auth/register', celebrate(registerUserSchema), registerUser);
authRouter.post('/auth/login', celebrate(loginUserSchema), loginUser);
authRouter.post('/auth/logout', logoutUser);
authRouter.post('/auth/refresh', refreshSession);

export default authRouter;
