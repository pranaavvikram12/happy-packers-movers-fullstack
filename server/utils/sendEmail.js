const nodemailer = require('nodemailer');

let transporter;

/** Created lazily so .env is guaranteed to be loaded first. */
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // STARTTLS on 587
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
};

/** Escape user input before placing it inside the HTML email. */
const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** Remove CR/LF so user input can never inject extra email headers. */
const singleLine = (value = '') => String(value).replace(/[\r\n]+/g, ' ').trim();

/**
 * Send the "New Lead" notification to BUSINESS_RECEIVER_EMAIL.
 * Subject: New Lead: Enquiry from [Full Name] - [Service]
 */
const sendEnquiryEmail = async ({ fullName, phone, service, message }) => {
  const { EMAIL_USER, EMAIL_PASS, BUSINESS_RECEIVER_EMAIL } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS || !BUSINESS_RECEIVER_EMAIL) {
    throw new Error('Email env vars (EMAIL_USER, EMAIL_PASS, BUSINESS_RECEIVER_EMAIL) are not set');
  }

  const receivedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const row = (label, valueHtml, shaded, last) => `
    <tr${shaded ? ' style="background-color:#fff7ed;"' : ''}>
      <td style="padding:12px 16px;font-weight:600;color:#9a3412;width:140px;vertical-align:top;${last ? '' : 'border-bottom:1px solid #e5e7eb;'}">${label}</td>
      <td style="padding:12px 16px;color:#1f2937;${last ? '' : 'border-bottom:1px solid #e5e7eb;'}">${valueHtml}</td>
    </tr>`;

  const messageHtml = message
    ? escapeHtml(message).replace(/\r?\n/g, '<br/>')
    : '<em style="color:#9ca3af;">No message provided</em>';

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:24px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:8px;overflow:hidden;">
        <tr><td style="background-color:#F97316;padding:24px 32px;">
          <h1 style="margin:0;color:#ffffff;font-size:22px;">🚚 Happy Packers &amp; Movers and Logistics</h1>
          <p style="margin:4px 0 0;color:#fff3e0;font-size:13px;">New Lead — Customer Enquiry Received</p>
        </td></tr>
        <tr><td style="padding:28px 32px;">
          <p style="margin:0 0 18px;color:#333;font-size:15px;line-height:1.5;">A new enquiry was submitted through the website:</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:6px;">
            ${row('Full Name', escapeHtml(fullName), true)}
            ${row('Phone', `<a href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ''))}" style="color:#1f2937;">${escapeHtml(phone)}</a>`, false)}
            ${row('Service', escapeHtml(service), true)}
            ${row('Message', messageHtml, false, true)}
          </table>
        </td></tr>
        <tr><td style="background-color:#f9fafb;padding:16px 32px;border-top:1px solid #e5e7eb;">
          <p style="margin:0;color:#6b7280;font-size:12px;">Received: ${receivedAt} (IST)</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    'New enquiry received from the website',
    '',
    `Full Name : ${fullName}`,
    `Phone     : ${phone}`,
    `Service   : ${service}`,
    `Message   : ${message || '(none)'}`,
    '',
    `Received: ${receivedAt} (IST)`,
  ].join('\n');

  const info = await getTransporter().sendMail({
    from: `"Happy Packers & Movers and Logistics" <${EMAIL_USER}>`,
    to: BUSINESS_RECEIVER_EMAIL,
    subject: `New Lead: Enquiry from ${singleLine(fullName)} - ${singleLine(service)}`,
    text,
    html,
  });

  console.log(`✅ Enquiry email sent (messageId: ${info.messageId})`);
  return info;
};

module.exports = sendEnquiryEmail;
module.exports.escapeHtml = escapeHtml;
