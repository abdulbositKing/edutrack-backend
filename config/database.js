const { Sequelize } = require("sequelize");
const path = require("path");

let sequelize;

const dbName = process.env.DB_NAME || "edutrack";
const dbUser = process.env.DB_USER || "postgres";
const dbPassword = process.env.DB_PASSWORD !== undefined ? String(process.env.DB_PASSWORD) : "postgres";
const dbHost = process.env.DB_HOST || "localhost";
const dbPort = process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432;

if (process.env.USE_POSTGRES === "true" || process.env.DB_PASSWORD) {
  sequelize = new Sequelize(dbName, dbUser, dbPassword, {
    host: dbHost,
    port: dbPort,
    dialect: "postgres",
    logging: false,
  });
} else {
  sequelize = new Sequelize({
    dialect: "sqlite",
    storage: path.join(__dirname, "../database.sqlite"),
    logging: false,
  });
}

module.exports = sequelize;