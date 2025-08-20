import nodemailer from 'nodemailer';
import { env } from '../config/index.js';

export const sendEmail = async ({ to, subject, text }) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: env.emailUser,
      pass: env.emailPass,
    },
  });

  await transporter.sendMail({
    from: env.emailUser,
    to,
    subject,
    text,
  });
};
