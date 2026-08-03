require("dotenv").config();
const { MongoClient } = require("mongodb");

let db;
let client;

async function connectDB() {
    if (db) {
        return db;
    }
    try {
        const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
        const dbName = process.env.DB_NAME || "order_management_db";

        client = new MongoClient(uri);
        await client.connect();
        db = client.db(dbName);

        console.log(`MongoDB connected to database: ${dbName}`);
        return db;
    } catch (err) {
        console.error("Error connecting to MongoDB:", err.message);
        process.exit(1);
    }
}

process.on("SIGINT", async () => {
    if (client) {
        await client.close();
        console.log("MongoDB connection closed");
        process.exit(0);
    }
});

module.exports = { connectDB };

