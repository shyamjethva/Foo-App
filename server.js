const express = require("express");
const colors = require("colors");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const connectDb = require("./config/db");


// rest object
const app = express()

const port = 3000;

// middlerwares 
app.use(cors()); // middlerware
app.use(express.json()); //middlerware
app.use(morgan("dev"));

// dot en config
dotenv.config();

// db connection

connectDb();

//routers
app.use("/api/v1/test", require('./routers/testrouter'));
app.use("/api/v1/auth", require('./routers/authRoutes'));
app.use("/api/v1/user", require('./routers/userRoutes'));
app.use("/api/v1/resturant", require('./routers/resturantRoutes'));
app.use("/api/v1/category", require('./routers/categoryRoutes'));
app.use("/api/v1/food", require('./routers/FoodRoutes'));
app.use("/api/v1/order", require('./routers/ordersRoutes'));


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  console.log("running properly".bgMagenta);
});

