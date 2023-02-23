const express = require("express");
require("express-async-errors");
const cors = require("cors");
require("dotenv").config({ path: "./.env" });
const app = express();
const fs = require("fs");
const logger = require("./helpers/logger");

// Import methods
const dbConnection = require("./helpers/dbConnection");
const path = require("path");
const apiErrorHandler = require("./err/api-error-handler");
const appCfg = require("./helpers/appConfig");
const dir = "./upload";

// Database Connection
dbConnection();
// View engine setup
app.set("view engine", "ejs");

//list of middleware used
const isDev = process.env.DEV || false;
if (isDev) logger(app);

app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname, "./client/build")));
app.use(express.urlencoded({ extended: true }));

app.use("/user", require("./routes/user"));
app.use("/feeder", require("./routes/feeder"));
app.use("/admin", require("./routes/admin"));

// Error handling middleware
app.use(apiErrorHandler);

//Make sure Directory is created
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
}
const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});

//Handle Promise Rejection
process.on("unhandledRejection", (error) => {
  throw error;
});

process.on("uncaughtException", function (err) {
  console.error(new Date().toUTCString() + " uncaughtException:", err.message);
  console.error(err.stack);
  process.exit(1);
});
