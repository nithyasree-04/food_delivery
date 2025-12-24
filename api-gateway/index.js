const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

/* =========================
   CORS (for browser frontend)
   ========================= */
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") {
        return res.sendStatus(200);
    }
    next();
});

/* =========================
   RESTAURANT SERVICE (READ)
   ========================= */

// List restaurants
app.get("/restaurants", async (req, res) => {
    try {
        const response = await axios.get(
            "http://localhost:6000/restaurants"
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Restaurant service unavailable" });
    }
});

// Restaurant menu
app.get("/restaurants/:id/menu", async (req, res) => {
    try {
        const response = await axios.get(
            `http://localhost:6000/restaurants/${req.params.id}/menu`
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Menu service unavailable" });
    }
});

/* =========================
   ORDER SERVICE
   ========================= */

// Place order
app.post("/order", async (req, res) => {
    try {
        const response = await axios.post(
            "http://localhost:5001/order",
            req.body
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Order service unavailable" });
    }
});

// Get order status
app.get("/order/status/:id", async (req, res) => {
    try {
        const response = await axios.get(
            `http://localhost:5001/order/${req.params.id}`
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Order status unavailable" });
    }
});

// Update order status (internal use)
app.post("/order/:id/status", async (req, res) => {
    try {
        const response = await axios.post(
            `http://localhost:5001/order/${req.params.id}/status`,
            req.body
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Order update failed" });
    }
});

/* =========================
   PAYMENT SERVICE (JAVA)
   ========================= */

// Get payment status
app.get("/payment/status/:id", async (req, res) => {
    try {
        const response = await axios.get(
            `http://localhost:5002/status/${req.params.id}`
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Payment service unavailable" });
    }
});

/* =========================
   DELIVERY SERVICE (MOCK)
   ========================= */

// Assign delivery partner
app.post("/delivery/assign", async (req, res) => {
    try {
        const response = await axios.post(
            "http://localhost:7000/assign",
            req.body
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Delivery service unavailable" });
    }
});

// Complete delivery
app.post("/delivery/complete", async (req, res) => {
    try {
        const response = await axios.post(
            "http://localhost:7000/complete",
            req.body
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Delivery completion failed" });
    }
});

/* =========================
   HEALTH CHECK
   ========================= */
app.get("/health", (req, res) => {
    res.send("API Gateway is UP");
});

/* =========================
   START SERVER
   ========================= */
app.listen(3000, () => {
    console.log("✅ API Gateway running on port 3000");
});
