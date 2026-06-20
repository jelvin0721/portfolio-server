const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const portfolioRoutes = require("./routes/portfolioRoutes");
app.use("/api/portfolio", portfolioRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});