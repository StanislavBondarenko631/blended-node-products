import { Session } from "../models/session.js";

export const FIFTEEN_MINUTES = 15 * 60 * 1000;
export const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

export const createSession = async (userId) => {
    const accessToken = crypto.randomUUID();
    const refreshToken = crypto.randomUUID();

    return Session.create({
        userId,
        accessToken,
        refreshToken,
        accessTokenValidUntil: new Date(Date.now() + FIFTEEN_MINUTES),
        refreshTokenValidUntil: new Date(Date.now() + THIRTY_DAYS)
    });
};

export const setSessionCookie = (response, session) => {
    response.cookie('accessToken', session.accessToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        maxAge: FIFTEEN_MINUTES,
    });

    response.cookie('refreshToken', session.refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        maxAge: THIRTY_DAYS,
    });

    response.cookie('sessionId', session._id, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        maxAge: THIRTY_DAYS,
    });

};
