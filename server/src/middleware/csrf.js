
import crypto from "node:crypto";

export function getCsrfToken(req) {
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto
            .randomBytes(32)
            .toString("hex");
    }

    return req.session.csrfToken;
}

export function verifyCsrf(req, res, next) {
    const token = req.get("X-CSRF-Token");
    const expected = req.session?.csrfToken;

    if (
        typeof token !== "string" ||
        typeof expected !== "string" ||
        token.length !== expected.length ||
        !crypto.timingSafeEqual(
            Buffer.from(token),
            Buffer.from(expected)
        )
    ) {
        return res.status(403).json({
            success: false,
            message: "Invalid CSRF token",
        });
    }

    next();
}
