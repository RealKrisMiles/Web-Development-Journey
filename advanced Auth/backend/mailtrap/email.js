import { VERIFICATION_EMAIL_TEMPLATE, PASSWORD_RESET_REQUEST_TEMPLATE,PASSWORD_RESET_SUCCESS_TEMPLATE } from "./emailTemplates.js"
import { mailTrapClient,sender } from "./mailtrap.js"

export const sendVerificationEmail = async (email, verificationToken) => {
	const recipient = [{ email }];

	try {
		const response = await mailTrapClient.send({
			from: sender,
			to: recipient,
			subject: "Verify your email",
			html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
			category: "Email Verification",
		});

		console.log("Email sent successfully");
	} catch (error) {
		console.error(`Error sending verification`, error);

		throw new Error(`Error sending verification email: ${error}`);
	}
};

export const sendWelcomeEmail = async (email, name) => {
	const recipient = [{ email }];

	try {
		const response = await mailTrapClient.send({
			from: sender,
			to: recipient,
			template_uuid: "7403ad6a-e520-4c42-92de-5676d8b73636",
			template_variables: {
				company_info_name: "Auth Company",
				name: name,
			},
		});

		console.log("Welcome email sent successfully", response);
	} catch (error) {
		console.error(`Error sending welcome email`, error);

		throw new Error(`Error sending welcome email: ${error}`);
	}
};

export const sendPasswordResetEmail= async(email,resetURL)=>{
    const recipient = [{email}];
    try {
         await mailTrapClient.send({
			from: sender,
			to: recipient,
            subject:"password reset mail",
			html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}",resetURL),
			category:"reset password",
		});
    } catch (error) {
        console.error(`Error sending password reset email`, error);

		throw new Error(`Error sending password reset email: ${error}`);
    }
}

export const sendResetSuccessEmail = async(email)=>{
    const recipient = [{email}];
    try {
        await mailTrapClient.send({
            from:sender,
            to:recipient,
            subject:"your password has been reset",
            html:PASSWORD_RESET_SUCCESS_TEMPLATE,
            category:"password reset success mail"
        })
   
    } catch (error) {
        console.error(`Error resetting password reset email`, error);

		throw new Error(`Error resetting password reset email: ${error}`);
    }
}