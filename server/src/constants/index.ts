import * as dotenv from 'dotenv'
dotenv.config()

export default {
    // Database variables 
    HOST: process.env.DB_HOST,
    PORT: process.env.DB_PORT,
    DATABASE: process.env.DB_NAME,
    USER: process.env.DB_USER,
    PASSWORD: process.env.DB_PASSWORD,
    SSL: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,

    // Server variables
    SERVER_PORT: process.env.SERVER_PORT,
    CLIENT_PORT: process.env.CLIENT_PORT,
    SECRET: process.env.SECRET,
    CLIENT_HOST: process.env.CLIENT_HOST,
    SERVER_HOST: process.env.SERVER_HOST,

    // Misc variables
    EMAIL_SMTP: process.env.EMAIL_SMTP,
    EMAIL_ADDRESS: process.env.EMAIL_ADDRESS,
    EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
    SMTP_PORT: process.env.SMTP_PORT,
    NODE_ENV: process.env.NODE_ENV,
}