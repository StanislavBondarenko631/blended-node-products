import { Router } from 'express';
import {
  loginUserSchema,
  registerUserSchema,
  requestResetEmailSchema,
  resetPasswordSchema,
} from '../validations/authValidations.js';
import { celebrate } from 'celebrate';
import {
  loginUser,
  logoutUser,
  refreshSession,
  registerUser,
  requestResetEmail,
  resetPassword,
} from '../controllers/authController.js';

const authRouter = Router();

authRouter.post('/auth/register', celebrate(registerUserSchema), registerUser);
authRouter.post('/auth/login', celebrate(loginUserSchema), loginUser);
authRouter.post('/auth/logout', logoutUser);
authRouter.post('/auth/refresh', refreshSession);

authRouter.post('/auth/request-reset-email', celebrate(requestResetEmailSchema), requestResetEmail);
authRouter.post('/auth/reset-password', celebrate(resetPasswordSchema), resetPassword);

export default authRouter;

//http://localhost:3015/reset-password?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YjE1ODk1M2Y1MTNiYjAwNzkxNzI1OWUiLCJlbWFpbCI6Imp1bGlhLnJla2ExQGdtYWlsLmNvbSIsImlhdCI6MTc5NzE1NDE4NiwiZXhwIjoxNzk3MTU1Mzg2fQ.NG86RGHm4qirasmVhvSKNyuLYIxBKVjubxjp3dZrN5w
