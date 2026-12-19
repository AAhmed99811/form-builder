// Authentication routes.

import { Router } from "express";
import rateLimit from "express-rate-limit";
import crypto from "node:crypto";

import db from "../config/database.js";
import { verifyGoogleCredential } from "../services/google.service.js";
import { getCsrfToken, verifyCsrf } from "../middleware/csrf.js";

const router = Router();

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many login attempts. Try again later.",
    },
});

const getUserByGoogleId = db.prepare(`
  SELECT
    id,
    google_id AS googleId,
    email,
    name,
    picture,
    created_at AS createdAt
  FROM users
  WHERE google_id = ?
`);

const upsertUser = db.prepare(`
  INSERT INTO users (
    google_id,
    email,
    name,
    picture,
    email_verified,
    last_login_at,
    updated_at
  )
  VALUES (?, ?, ?, ?, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
  ON CONFLICT(google_id)
  DO UPDATE SET
    email = excluded.email,
    name = excluded.name,
    picture = excluded.picture,
    email_verified = 1,
    last_login_at = CURRENT_TIMESTAMP,
    updated_at = CURRENT_TIMESTAMP
`);

function publicUser(user) {
    return {
        id: user.id,
        email: user.email,
        name: user.name,
        picture: user.picture,
        createdAt: user.createdAt,
    };
}

function requireSameOrigin(req, res, next) {
    const origin = req.get("Origin");

    if (
        origin !== process.env.FRONTEND_ORIGIN
    ) {
        return res.status(403).json({
            success: false,
            message: "Invalid request origin",
        });
    }

    next();
}

// Initialize a CSRF token before login.
router.get("/csrf", (req, res) => {
    res.set("Cache-Control", "no-store");

    res.json({
        success: true,
        csrfToken: getCsrfToken(req),
    });
});

// Google login
router.post(
    "/google",
    loginLimiter,
    requireSameOrigin,
    verifyCsrf,
    async (req, res, next) => {
        try {
            const { credential } = req.body ?? {};

            const identity = await verifyGoogleCredential(credential);

            upsertUser.run(
                identity.googleId,
                identity.email,
                identity.name,
                identity.picture
            );

            const user = getUserByGoogleId.get(identity.googleId);

            // Prevent session fixation.
            req.session.regenerate((error) => {
                if (error) return next(error);

                req.session.userId = user.id;

                // Rotate CSRF token after login.
                req.session.csrfToken = crypto.randomBytes(32).toString("hex");

                req.session.save((saveError) => {
                    if (saveError) return next(saveError);

                    res.set("Cache-Control", "no-store");

                    res.json({
                        success: true,
                        user: publicUser(user),
                        csrfToken: req.session.csrfToken,
                    });
                });
            });
        } catch (error) {
            if (error.message?.includes("Google")) {
                return res.status(401).json({
                    success: false,
                    message: "Google authentication failed",
                });
            }

            next(error);
        }
    }
);

// Check existing session
router.get("/me", (req, res) => {
    res.set("Cache-Control", "no-store");

    if (!req.session.userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthenticated",
        });
    }

    const user = db.prepare(`
    SELECT
      id,
      email,
      name,
      picture,
      created_at AS createdAt
    FROM users
    WHERE id = ?
  `).get(req.session.userId);

    if (!user) {
        return req.session.destroy(() => {
            res.clearCookie("fb.sid", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
            });

            res.status(401).json({
                success: false,
                message: "Session expired",
            });
        });
    }

    res.json({
        success: true,
        user,
        csrfToken: getCsrfToken(req),
    });
});

// Logout
router.post(
    "/logout",
    requireSameOrigin,
    verifyCsrf,
    (req, res) => {
        req.session.destroy((error) => {
            if (error) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to logout",
                });
            }

            res.clearCookie("fb.sid", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
            });

            res.json({
                success: true,
                message: "Logged out successfully",
            });
        });
    }
);

export default router;
