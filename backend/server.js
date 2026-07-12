require("dotenv").config({ quiet: true }); // suppress dotenv's random startup ad banner
const app = require("./app");

const PORT = process.env.PORT || 5001;

const server = app.listen(PORT, () => {
    console.log(`AlphaLens backend running on http://localhost:${PORT}`);
});

server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.error(
            `\nPort ${PORT} is already in use by another process.\n` +
            `Either stop whatever is using it, or run this on a different port:\n` +
            `  - change PORT in backend/.env (e.g. PORT=5002)\n` +
            `  - change VITE_API_BASE_URL in the frontend's .env to match (e.g. http://localhost:5002)\n`
        );
        process.exit(1);
    }
    throw error;
});
