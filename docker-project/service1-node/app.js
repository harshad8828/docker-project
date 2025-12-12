const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Service 1: Node.js API is running!");
});

app.listen(3001, () => console.log("Node service running on port 3001"));
