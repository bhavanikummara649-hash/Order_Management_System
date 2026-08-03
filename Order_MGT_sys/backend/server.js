const express = require("express");

const cors = require("cors");

const {
    connectDB
} = require("./src/config/db");

const orderRoutes = require(
    "./src/routes/orderRoutes"
);


const app = express();

const port = 3000;


// Middleware

app.use(cors());

app.use(express.json());


// Connect MongoDB

connectDB();


// Home API

app.get("/", (req, res) => {
    res.send(
        "Order Management Backend Running"
    );
});


// Order APIs

app.use(
    "/api/orders",
    orderRoutes
);


// Start server

app.listen(port, () => {
    console.log(
        `Server running at http://localhost:${port}`
    );
});