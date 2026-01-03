const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/mongo");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/change-requests", require("./Routes/changeRequests"));

const PORT = 5001;
app.listen(PORT, () => console.log(`Messaging API running on port ${PORT}`));