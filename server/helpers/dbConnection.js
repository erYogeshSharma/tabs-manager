const mongoose = require("mongoose");
const appCfg = require("./appConfig");

/*-----------------------------------------------------------------
 * MongoDB Connection
 *-----------------------------------------------------------------*/
module.exports = () => {
  const self = module.exports;
  return mongoose
    .connect(appCfg.dbConnection, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      if (appCfg.isDev) {
        mongoose.set("debug", true);
      }
    })
    .catch((err) => {
      console.error("Failed to connect to mongo on startup - retrying in 5 sec");
      setTimeout(self, 5000);
    });
};
