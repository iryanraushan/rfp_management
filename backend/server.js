require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const rfpRoutes = require('./routes/rfp.route')
const vendorRoutes = require("./routes/vendor.route");
const proposalRoutes = require("./routes/proposal.route");
const comparisonRoutes = require("./routes/comparison.route");

const app = express();
connectDB();

app.use(express.json());

app.use("/api/rfp", rfpRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/proposals", proposalRoutes);
app.use("/api/rfp", comparisonRoutes)

app.get("/", (req, res) => {
  res.send("Server is running & DB connected");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
