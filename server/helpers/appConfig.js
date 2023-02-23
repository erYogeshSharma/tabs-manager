/*------------------------------------------------------------------------
 * Class to read and default all configurations from Environment variables
 *------------------------------------------------------------------------*/
const AppConfig = {
  isDev: process.env.DEV || false,
  dbConnection: process.env.ATLAS_URI,
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5000,
  jwtSecret: process.env.JWT_SECRET || "tabsMgr",
};

module.exports = AppConfig;
