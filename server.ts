import express, { Request, Response } from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Types
interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

// API Endpoint for sending contact form emails
app.post('/api/send-email', async (req: Request, res: Response) => {
  try {
    const formData: ContactFormData = req.body;

    // Validate form data
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      return res.status(400).json({
        success: false,
        error: '缺少必填字段，请检查表单数据。',
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return res.status(400).json({
        success: false,
        error: '邮箱格式不正确，请输入有效的邮箱地址。',
      });
    }

    // Get API credentials from environment variables (server-side only)
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    if (!resendApiKey || !fromEmail) {
      console.error('Missing Resend API configuration');
      return res.status(500).json({
        success: false,
        error: '服务器配置错误，请稍后重试。',
      });
    }

    // Build email content
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">新的咨询请求</h2>
        <table style="width: 100%; margin-top: 20px; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold; width: 120px;">姓名:</td>
            <td style="padding: 8px;">${formData.name}</td>
          </tr>
          <tr>
            <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold;">邮箱:</td>
            <td style="padding: 8px;">${formData.email}</td>
          </tr>
          <tr>
            <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold;">电话:</td>
            <td style="padding: 8px;">${formData.phone || '未提供'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold;">主题:</td>
            <td style="padding: 8px;">${formData.subject}</td>
          </tr>
          <tr>
            <td colspan="2" style="padding: 8px; background-color: #f5f5f5; font-weight: bold;">消息内容:</td>
          </tr>
          <tr>
            <td colspan="2" style="padding: 12px; border: 1px solid #ddd;">${formData.message.replace(/\n/g, '<br>')}</td>
          </tr>
        </table>
        <p style="color: #666; font-size: 12px; margin-top: 20px; border-top: 1px solid #ddd; padding-top: 10px;">
          此邮件由网站联系表单自动发送，请不要直接回复此邮件。
        </p>
      </div>
    `;

    // Send email via Resend API
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: ['support@bitqai.com'],
        subject: `新咨询: ${formData.subject}`,
        html: emailContent,
        reply_to: formData.email,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error('Resend API Error:', {
        status: resendResponse.status,
        statusText: resendResponse.statusText,
        body: errorText,
      });

      // Determine error message based on status code
      let errorMessage = '邮件发送失败，请稍后重试。';
      if (resendResponse.status === 401) {
        errorMessage = '服务器认证失败，请联系技术支持。';
      } else if (resendResponse.status === 429) {
        errorMessage = '请求过于频繁，请稍后再试。';
      } else if (resendResponse.status >= 500) {
        errorMessage = '邮件服务暂时不可用，请稍后重试。';
      }

      return res.status(resendResponse.status).json({
        success: false,
        error: errorMessage,
      });
    }

    const responseData = await resendResponse.json();
    console.log('Email sent successfully:', responseData);

    return res.status(200).json({
      success: true,
      message: '邮件发送成功！我们会尽快回复您。',
      data: responseData,
    });
  } catch (error) {
    console.error('Email send error:', error);

    let errorMessage = '服务器错误，请稍后重试。';
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return res.status(500).json({
      success: false,
      error: errorMessage,
    });
  }
});

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Send emails to: http://localhost:${PORT}/api/send-email`);
});
