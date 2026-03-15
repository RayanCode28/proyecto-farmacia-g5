import pg from "pg"
import dotenv from "dotenv"
dotenv.config()

export const pool = new pg.Pool({
    user: process.env.USER_DB,
    host: process.env.HOST_DB,
    password: process.env.PASSWORD_DB,
    database: process.env.DATABASE_NAME,
    port: process.env.PORT_DB
})
