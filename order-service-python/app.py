from flask import Flask, request, jsonify
import uuid
import requests

app = Flask(__name__)

# =========================
# In-memory order store
# =========================
orders = {}
# orderId -> {
#   status: PLACED | PREPARING | OUT_FOR_DELIVERY | DELIVERED
# }

# =========================
# Helper: Notify service
# =========================
def notify(order_id, status):
    try:
        requests.post(
            "http://localhost:8000/notify",
            json={
                "orderId": order_id,
                "status": status
            },
            timeout=2
        )
    except:
        print("⚠️ Notification service unavailable")

# =========================
# Place Order
# =========================
@app.route("/order", methods=["POST"])
def place_order():
    order_id = str(uuid.uuid4())

    orders[order_id] = {
        "status": "PLACED"
    }

    notify(order_id, "PLACED")

    return jsonify({
        "orderId": order_id,
        "status": "PLACED"
    })

# =========================
# Get Order Status
# =========================
@app.route("/order/<order_id>", methods=["GET"])
def get_order_status(order_id):
    order = orders.get(order_id)

    if not order:
        return jsonify({"error": "Order not found"}), 404

    return jsonify({
        "orderId": order_id,
        "status": order["status"]
    })

# =========================
# Update Order Status
# (Used by restaurant / delivery)
# =========================
@app.route("/order/<order_id>/status", methods=["POST"])
def update_order_status(order_id):
    order = orders.get(order_id)

    if not order:
        return jsonify({"error": "Order not found"}), 404

    new_status = request.json.get("status")

    valid_statuses = [
        "PLACED",
        "PREPARING",
        "OUT_FOR_DELIVERY",
        "DELIVERED"
    ]

    if new_status not in valid_statuses:
        return jsonify({"error": "Invalid status"}), 400

    order["status"] = new_status

    notify(order_id, new_status)

    return jsonify({
        "orderId": order_id,
        "status": new_status
    })

# =========================
# Health Check
# =========================
@app.route("/health", methods=["GET"])
def health():
    return "Order Service is UP"

# =========================
# Start Server
# =========================
if __name__ == "__main__":
    print("✅ Order Service running on port 5001")
    app.run(port=5001)
