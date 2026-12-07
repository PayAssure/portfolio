import type { NextApiRequest, NextApiResponse } from 'next'
import { sendContactEmails, type ContactFormData } from '../../actions/emailActions'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { applicantType, company, town, businessDescription, deliveriesPerWeek, phone } = req.body as ContactFormData

  if (!applicantType || !company || !town || !businessDescription || !deliveriesPerWeek || !phone) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    await sendContactEmails({ applicantType, company, town, businessDescription, deliveriesPerWeek, phone })
    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Email send error:', error)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
