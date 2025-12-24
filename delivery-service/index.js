const express = require("express");
const axios = require("axios");
const app = express();
app.use(express.json());

app.post("/assign", async (req, res) => {
  const { orderId } = req.body;

  await axios.post(
    `http://localhost:5001/order/${orderId}/status`,
    { status: "OUT_FOR_DELIVERY" }
  );

  res.json({ orderId, rider: "Rider-101" });
});

app.post("/complete", async (req, res) => {
  const { orderId } = req.body;

  await axios.post(
    `http://localhost:5001/order/${orderId}/status`,
    { status: "DELIVERED" }
  );

  res.json({ orderId, status: "DELIVERED" });
});

app.listen(7000, () =>
  console.log("Delivery Service running on 7000")
);
