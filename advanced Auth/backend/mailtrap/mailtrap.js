import { MailtrapClient } from "mailtrap";
import dotenv from "dotenv";

dotenv.config();

const ENDPOINT = process.env.MAILTRAP_ENDPOINT; // Ensure correct variable name
const TOKEN = process.env.MAILTRAP_TOKEN;       // Ensure correct variable name

export const mailTrapClient = new MailtrapClient({
  endpoint: ENDPOINT,
  token: TOKEN
});

export const sender = {
  email: "hello@demomailtrap.com",
  name: "Kris Miles",
};



// client
//   .send({
//     from: sender,
//     to: recipients,
//     subject: "You are awesome!",
//     text: "Congrats for sending test email with Mailtrap!",
//     category: "Integration Test",
//   })
//   .then(console.log)
//   .catch(console.error);