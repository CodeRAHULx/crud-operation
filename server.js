import express from "express";
const app = express();

import mongoconnect from "./config/db.js";
import router from "./routes/productRoutes.js";

// parse JSON request bodies
app.use(express.json());

// mount API router
app.use("/api/v1", router);



const startServer = async () => {
  try {
    await mongoconnect();

    app.listen(3000, () => {
      console.log("server is start now");
    });
  } catch (error) {
    console.log("failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
