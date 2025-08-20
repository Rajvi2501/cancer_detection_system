import Contact from '../models/Contact.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendEmail } from '../utils/email.js';

// @desc    Save contact message & send email
export const sendMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  const contact = await Contact.create({ name, email, message });

  // Send email notification
  await sendEmail({
    to: process.env.EMAIL_USER,
    subject: 'New Contact Message',
    text: `From: ${name} (${email})\n\n${message}`,
  });

  res.status(201).json({ success: true, message: 'Message received', contact });
});
