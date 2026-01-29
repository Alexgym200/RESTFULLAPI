const dotenv = require("dotenv");
dotenv.config(); // φορτώνει το .env

const app = require("./app");
const connectDB = require("./config/db");

// σύνδεση με MongoDB
connectDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
