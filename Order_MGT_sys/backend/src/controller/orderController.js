const { ObjectId } = require("mongodb");
const { connectDB } = require("../config/db");

// Allowed order statuses
const VALID_STATUSES = ["Pending", "Processing", "Completed", "Cancelled"];

// Helper to generate unique human-readable order ID like ORD-1001
async function generateOrderId(db) {
    const lastOrder = await db
        .collection("orders")
        .find({ orderId: { $exists: true } })
        .sort({ createdAt: -1 })
        .limit(1)
        .toArray();

    if (lastOrder.length > 0 && lastOrder[0].orderId) {
        const lastNum = parseInt(lastOrder[0].orderId.replace("ORD-", ""), 10);
        if (!isNaN(lastNum)) {
            return `ORD-${lastNum + 1}`;
        }
    }
    const count = await db.collection("orders").countDocuments();
    return `ORD-${1001 + count}`;
}

// =================================
// GET ALL ORDERS (With Search, Filter, Sort)
// =================================
async function getAllOrders(req, res) {
    try {
        const { search, status, sortBy } = req.query;
        const db = await connectDB();

        // Query filter setup
        const query = {};

        if (status && status !== "All") {
            query.status = status;
        }

        if (search && search.trim() !== "") {
            const searchRegex = new RegExp(search.trim(), "i");
            query.$or = [
                { customer_name: searchRegex },
                { product: searchRegex },
                { orderId: searchRegex }
            ];
        }

        // Sorting setup
        let sortOption = { createdAt: -1 }; // Default newest first
        if (sortBy === "oldest") sortOption = { createdAt: 1 };
        else if (sortBy === "price_high") sortOption = { total_price: -1 };
        else if (sortBy === "price_low") sortOption = { total_price: 1 };
        else if (sortBy === "quantity_high") sortOption = { quantity: -1 };
        else if (sortBy === "quantity_low") sortOption = { quantity: 1 };

        const orders = await db
            .collection("orders")
            .find(query)
            .sort(sortOption)
            .toArray();

        res.status(200).json({
            success: true,
            total: orders.length,
            orders: orders
        });
    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch orders"
        });
    }
}

// =================================
// GET DASHBOARD STATS
// =================================
async function getDashboardStats(req, res) {
    try {
        const db = await connectDB();
        const orders = await db.collection("orders").find({}).toArray();

        const totalOrders = orders.length;
        let totalRevenue = 0;
        let pending = 0;
        let processing = 0;
        let completed = 0;
        let cancelled = 0;

        orders.forEach(order => {
            if (order.status !== "Cancelled") {
                totalRevenue += Number(order.total_price || 0);
            }
            if (order.status === "Pending") pending++;
            else if (order.status === "Processing") processing++;
            else if (order.status === "Completed") completed++;
            else if (order.status === "Cancelled") cancelled++;
        });

        res.status(200).json({
            success: true,
            stats: {
                totalOrders,
                totalRevenue,
                pending,
                processing,
                completed,
                cancelled
            }
        });
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics"
        });
    }
}

// =================================
// GET ORDER BY ID
// =================================
async function getOrderById(req, res) {
    try {
        const { id } = req.params;
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid MongoDB order ID format"
            });
        }

        const db = await connectDB();
        const order = await db.collection("orders").findOne({ _id: new ObjectId(id) });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            order: order
        });
    } catch (error) {
        console.error("Error fetching order:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

// =================================
// CREATE ORDER
// =================================
async function createOrder(req, res) {
    try {
        const {
            customer_name,
            product,
            quantity,
            total_price,
            status = "Pending"
        } = req.body;

        // Validation
        if (!customer_name || !product || quantity === undefined || total_price === undefined) {
            return res.status(400).json({
                success: false,
                message: "Customer name, product, quantity, and total price are required."
            });
        }

        const numQty = Number(quantity);
        const numPrice = Number(total_price);

        if (isNaN(numQty) || numQty <= 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive number greater than 0."
            });
        }

        if (isNaN(numPrice) || numPrice < 0) {
            return res.status(400).json({
                success: false,
                message: "Total price must be a valid non-negative number."
            });
        }

        if (!VALID_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: `Status must be one of: ${VALID_STATUSES.join(", ")}`
            });
        }

        const db = await connectDB();
        const orderId = await generateOrderId(db);

        const newOrder = {
            orderId,
            customer_name: customer_name.trim(),
            product: product.trim(),
            quantity: numQty,
            total_price: numPrice,
            status,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await db.collection("orders").insertOne(newOrder);
        const createdOrder = await db.collection("orders").findOne({ _id: result.insertedId });

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            order: createdOrder
        });
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

// =================================
// UPDATE ORDER
// =================================
async function updateOrder(req, res) {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID"
            });
        }

        const updateData = { ...req.body };
        if (!updateData || Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Update payload cannot be empty"
            });
        }

        // Sanitize & validate fields
        if (updateData.customer_name) updateData.customer_name = updateData.customer_name.trim();
        if (updateData.product) updateData.product = updateData.product.trim();
        if (updateData.quantity !== undefined) {
            updateData.quantity = Number(updateData.quantity);
            if (isNaN(updateData.quantity) || updateData.quantity <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Quantity must be greater than 0"
                });
            }
        }
        if (updateData.total_price !== undefined) {
            updateData.total_price = Number(updateData.total_price);
            if (isNaN(updateData.total_price) || updateData.total_price < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Total price must be non-negative"
                });
            }
        }
        if (updateData.status && !VALID_STATUSES.includes(updateData.status)) {
            return res.status(400).json({
                success: false,
                message: `Status must be one of: ${VALID_STATUSES.join(", ")}`
            });
        }

        updateData.updatedAt = new Date();
        delete updateData._id; // Ensure _id is not mutated

        const db = await connectDB();
        const result = await db.collection("orders").updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        const updatedOrder = await db.collection("orders").findOne({ _id: new ObjectId(id) });

        res.status(200).json({
            success: true,
            message: "Order updated successfully",
            order: updatedOrder
        });
    } catch (error) {
        console.error("Error updating order:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

// =================================
// DELETE ORDER
// =================================
async function deleteOrder(req, res) {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID"
            });
        }

        const db = await connectDB();
        const result = await db.collection("orders").deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting order:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

module.exports = {
    getAllOrders,
    getDashboardStats,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder
};