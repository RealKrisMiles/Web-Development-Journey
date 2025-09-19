import { VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplates.js";
import { client,sender } from "mailtrap"; 

export const sendVerificationMail =async(email,verificaionToken)=>{
    const recipient = {email}
    try {
        const reponse = await client.send({
            from:sender,
             to:recipients,
             subject:"verify your email",
             html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}",verificaionToken),
             category:"email verification"

        })
        console.log("email sent successfully",response())
    } catch (error) {
        console.log("Error while sending the verfication mail,",error)
    }
}