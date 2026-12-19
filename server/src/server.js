
import "dotenv/config";
import app from "./app.js";

const requiredVariables = [
    "GOOGLE_CLIENT_ID",
    "SESSION_SECRET",
    "FRONTEND_ORIGIN",
];

for (const variable of requiredVariables) {
    if (!process.env[variable]) {
        throw new Error(`Missing environment variable: ${variable}`);
    }
}

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});
