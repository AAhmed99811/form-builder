
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function verifyGoogleCredential(credential) {
    if (
        typeof credential !== "string" ||
        credential.length > 10000
    ) {
        throw new Error("Invalid Google credential");
    }

    const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload?.sub || !payload.email || !payload.email_verified) {
        throw new Error("Google account verification failed");
    }

    if (!payload.name) {
        throw new Error("Google account name is missing");
    }

    return {
        googleId: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture ?? null,
        emailVerified: true,
    };
}
