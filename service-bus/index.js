const express = require("express");
const app = express();
app.use(express.json());

let events = [];

app.post("/publish", (req, res) => {
    events.push(req.body);
    res.send("Event stored");
});

app.get("/consume", (req, res) => {
    res.json(events);
});

app.listen(4000, () => {
    console.log("Service Bus running on port 4000");
});
