import createHttpError from "http-errors";
import { User } from "../models/user.js";
import bcrypt from 'bcrypt';
import { createSession, setSessionCookie } from "../services/auth.js";


export const registerUser = async (request, response) => {
    const { name, email, password } = request.body;
    const emailInUse = await User.findOne({ email });
    if (emailInUse) {
        throw createHttpError(409, 'Email in use');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword });
    const newSession = await createSession(newUser._id);
    setSessionCookie(response, newSession);



    response.status(201).json(newUser);
};
