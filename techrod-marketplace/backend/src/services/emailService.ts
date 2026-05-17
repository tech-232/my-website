import nodemailer from 'nodemailer';
import { config } from '../config';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: config.SMTP_USER,
    pass: config.SMTP_PASSWORD,
  },
});

export const sendEmail = async (
  to: string,
  subject: string,
  html: string,
  attachments?: any[]
): Promise<boolean> => {
  try {
    await transporter.sendMail({
      from: config.FROM_EMAIL,
      to,
      subject,
      html,
      attachments,
    });
    console.log(`✉️ Email sent to ${to}`);
    return true;
  } catch (error) {
    console.error('❌ Email send failed:', error);
    return false;
  }
};

export const sendWelcomeEmail = (email: string, fullName: string): Promise<boolean> => {
  const html = `
    <h1>Welcome to TechRod Mobile Solution!</h1>
    <p>Hi ${fullName},</p>
    <p>Your account has been successfully created. You can now access all our premium GSM services.</p>
    <p><strong>Professional Mobile Unlocking, IMEI, Server & Remote GSM Services</strong></p>
    <br/>
    <p>Best regards,<br/>TechRod Team</p>
  `;
  return sendEmail(email, 'Welcome to TechRod Mobile Solution', html);
};

export const sendOrderConfirmationEmail = (
  email: string,
  orderDetails: any
): Promise<boolean> => {
  const html = `
    <h1>Order Confirmation</h1>
    <p>Your order has been received!</p>
    <p><strong>Tracking Code:</strong> ${orderDetails.trackingCode}</p>
    <p><strong>Amount:</strong> $${orderDetails.amount}</p>
    <p><strong>Status:</strong> ${orderDetails.status}</p>
    <br/>
    <p>Track your order at: <a href="https://techrod.com/orders/${orderDetails.id}">View Order</a></p>
  `;
  return sendEmail(email, 'Order Confirmation - TechRod', html);
};

export const sendPaymentConfirmationEmail = (
  email: string,
  paymentDetails: any
): Promise<boolean> => {
  const html = `
    <h1>Payment Confirmed</h1>
    <p>Your payment has been successfully processed!</p>
    <p><strong>Amount:</strong> $${paymentDetails.amount}</p>
    <p><strong>Transaction ID:</strong> ${paymentDetails.transactionId}</p>
    <br/>
    <p>Your wallet has been credited. You can now access your services.</p>
  `;
  return sendEmail(email, 'Payment Confirmed - TechRod', html);
};

export const send2FAEmail = (email: string, code: string): Promise<boolean> => {
  const html = `
    <h1>Two-Factor Authentication Code</h1>
    <p>Your 2FA verification code is:</p>
    <h2>${code}</h2>
    <p>This code will expire in 10 minutes.</p>
    <p><strong>Do not share this code with anyone.</strong></p>
  `;
  return sendEmail(email, '2FA Verification Code - TechRod', html);
};
