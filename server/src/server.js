import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

//.env config
dotenv.config();

//connect to mongo DB
connectDB();

const PORT = process.env.PORT;
//Run Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
