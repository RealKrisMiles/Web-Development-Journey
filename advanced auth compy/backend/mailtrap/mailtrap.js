import { MailtrapClient } from "mailtrap"
import dotenv from "dotenv"
dotenv.config();

const ENDPOINT = process.env.MAILTRAP_ENDPOINT; // Ensure correct variable name
const TOKEN = process.env.MAILTRAP_TOKEN;



export const client = new MailtrapClient({ 
    token: TOKEN,
    endpoint: ENDPOINT,

 });

export const sender = { 
    name: "kris miles", 
    email: "hello@demomailtrap.com" };

// client
//   .send({
//     from: sender,
//     to: [{ email: RECIPIENT_EMAIL }],
//     subject: "Hello from Mailtrap!",
//     text: "Welcome to Mailtrap Sending!",
//   })
//   .then(console.log)
//   .catch(console.error);