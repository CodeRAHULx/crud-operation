import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoconnect = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URL);
    console.log("it is done connect db");
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export default mongoconnect;
