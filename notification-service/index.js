const express = require("express");
const app = express();
app.use(express.json());

app.post("/notify", (req, res) => {
  console.log("🔔 Notification:", req.body);
  res.send("Notified");
});

app.listen(8000, () =>
  console.log("Notification Service running on 8000")
);
