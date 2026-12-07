import path from 'path'
import { companyNotificationTemplate } from './emailTemplates'

export type ContactFormData = {
  applicantType: string
  company: string
  town: string
  businessDescription: string
  deliveriesPerWeek: string
  phone: string
}

function getSmtpConfig() {
  return {
    host: process.env.SMTP_HOST ,
    port: Number(process.env.SMTP_PORT ),
    secure: process.env.SMTP_SECURE !== 'false', // true for port 465 (SSL/TLS)
    auth: {
      user: process.env.SMTP_USER ,
      pass: process.env.SMTP_PASS ,
    },
  }
}

export async function sendContactEmails(formData: ContactFormData) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error('SMTP configuration is required to send email')
  }

  const smtpConfig = getSmtpConfig()
  const nodemailer = await import('nodemailer')
  const transporter = nodemailer.createTransport(smtpConfig)
  const logoPath = path.join(process.cwd(), 'public', 'payassure-logo.png')

  const attachments = [
    {
      filename: 'payassure-logo.png',
      path: logoPath,
      cid: 'payassure-logo',
    },
  ]

  const companyMail = {
    from: `PayAssure <${process.env.SMTP_USER}>`,
    to: process.env.COMPANY_EMAIL,
    subject: `New Pilot 1 application from ${formData.company} • PayAssure website`,
    html: companyNotificationTemplate(formData),
    attachments,
  }

  const companyResult = await transporter.sendMail(companyMail)

  return {
    companyResult: {
      accepted: companyResult.accepted,
      rejected: companyResult.rejected,
      messageId: companyResult.messageId,
    },
  }
}
