import dotenv from "dotenv"
dotenv.config()

export const PORT = process.env.PORT_API || 3000
export const JWT_SECRET = process.env.JWT_SECRET