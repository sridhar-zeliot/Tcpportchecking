require("dotenv").config();
const net = require("net");

const HOST = process.env.HOST || "localhost";
const PORT = parseInt(process.env.PORT) || 7001;
const TIMEOUT = parseInt(process.env.TIMEOUT) || 5000;

const socket = new net.Socket();

socket.setTimeout(TIMEOUT);

socket.connect(PORT, HOST, () => {
    console.log(`✅ Port ${PORT} is OPEN on ${HOST}`);
    socket.destroy();
});

socket.on("error", (err) => {
    console.log(`❌ Port ${PORT} is CLOSED or BLOCKED on ${HOST}`);
});

socket.on("timeout", () => {
    console.log(`⏱️ Connection to ${HOST}:${PORT} TIMED OUT`);
    socket.destroy();
});