
const fs = require("fs");

function Datenow() {
    return new Date().toISOString(); // "2025-08-13T11:40:00.000Z"
}

function logReqRes(filename) {
    return (req, res, next) => {
        fs.appendFile(
            filename,
            `\n${Datenow()}:${req.ip} ${req.method}: ${req.method}\n`,
            (err) => {
                if (err) console.error("Log write error:", err);
                next();
            }
        );
    };
}

module.exports = {
    logReqRes,
};
