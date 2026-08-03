const { MongoClient } = require("mongodb");

const sampleOrders = [
    {
        orderId: "ORD-1001",
        customer_name: "Alice Smith",
        product: "Wireless Ergonomic Keyboard",
        quantity: 2,
        total_price: 159.98,
        status: "Completed",
        createdAt: new Date(Date.now() - 5 * 86400000),
        updatedAt: new Date(Date.now() - 5 * 86400000)
    },
    {
        orderId: "ORD-1002",
        customer_name: "Bob Johnson",
        product: "UltraHD 27-inch Monitor",
        quantity: 1,
        total_price: 349.50,
        status: "Processing",
        createdAt: new Date(Date.now() - 3 * 86400000),
        updatedAt: new Date(Date.now() - 2 * 86400000)
    },
    {
        orderId: "ORD-1003",
        customer_name: "Charlie Brown",
        product: "Noise Cancelling Headphones",
        quantity: 3,
        total_price: 599.97,
        status: "Pending",
        createdAt: new Date(Date.now() - 1 * 86400000),
        updatedAt: new Date(Date.now() - 1 * 86400000)
    },
    {
        orderId: "ORD-1004",
        customer_name: "Diana Prince",
        product: "USB-C Multiport Hub",
        quantity: 4,
        total_price: 119.96,
        status: "Completed",
        createdAt: new Date(Date.now() - 7 * 86400000),
        updatedAt: new Date(Date.now() - 6 * 86400000)
    },
    {
        orderId: "ORD-1005",
        customer_name: "Evan Wright",
        product: "Gaming Mouse RGB",
        quantity: 1,
        total_price: 49.99,
        status: "Cancelled",
        createdAt: new Date(Date.now() - 4 * 86400000),
        updatedAt: new Date(Date.now() - 4 * 86400000)
    }
];

async function seedDB() {
    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
    const dbName = process.env.DB_NAME || "order_management_db";
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const db = client.db(dbName);
        console.log(`Connected to ${dbName} for seeding...`);

        const count = await db.collection("orders").countDocuments();
        if (count === 0) {
            await db.collection("orders").insertMany(sampleOrders);
            console.log(`Successfully seeded ${sampleOrders.length} initial orders!`);
        } else {
            console.log(`Database already has ${count} orders. Skipping seed.`);
        }
    } catch (err) {
        console.error("Error seeding database:", err.message);
    } finally {
        await client.close();
    }
}

seedDB();
