require("dotenv").config();
const express = require("express");
const web3Routes = require("./routes/web3Routes");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/v1", web3Routes);

app.listen(PORT, () => {
  console.info(`Server started on port ${PORT}`);
});