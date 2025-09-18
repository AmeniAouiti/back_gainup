import { Injectable } from '@nestjs/common';
import { createTransport, Transporter, SendMailOptions } from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: Transporter;

  constructor() {
    this.transporter = createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: 'tmohamedali198@gmail.com',
        pass: 'ojyw unjd wicx zrqk',
      }
    });
  }

  async sendPasswordResetEmail(to: string, otp: string): Promise<string> {
    const mailOptions: SendMailOptions = {
      from: 'Service Security <tmohamedali198@gmail.com>',
      to: to,
      subject: 'Password Reset Request',
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>OTP for Password Reset</title>
            <style>
                body {
                    font-family: 'Roboto', sans-serif;
                    margin: 0;
                    padding: 0;
                    background-color: #0a0a0a;
                    color: #ffffff;
                }
                .container {
                    max-width: 600px;
                    margin: 40px auto;
                    background: linear-gradient(145deg, #001f3f, #000000);
                    padding: 24px;
                    border-radius: 16px;
                    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.8);
                    border: 1px solid #1f1f1f;
                }
                .header {
                    text-align: center;
                    padding: 16px 0;
                    background: linear-gradient(to right, #007bff, #0056b3);
                    color: #ffffff;
                    border-radius: 12px 12px 0 0;
                }
                .header h1 {
                    margin: 0;
                    font-size: 26px;
                    font-weight: 700;
                    letter-spacing: 1px;
                }
                .header .logo {
                    width: 80px;
                    margin: 16px auto 8px;
                }
                .content {
                    text-align: center;
                    padding: 20px;
                }
                .content p {
                    font-size: 16px;
                    line-height: 1.6;
                    margin: 16px 0;
                    color: #d1d1d1;
                }
                .otp {
                    font-size: 32px;
                    font-weight: bold;
                    color: #00ffcc;
                    margin: 20px 0;
                    background: linear-gradient(90deg, #00ffcc, #007bff);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .footer {
                    text-align: center;
                    font-size: 14px;
                    color: #808080;
                    margin-top: 20px;
                }
                .footer a {
                    color: #00ffcc;
                    text-decoration: none;
                    font-weight: bold;
                }
                .footer a:hover {
                    text-decoration: underline;
                }
                .sports-tagline {
                    margin-top: 16px;
                    font-size: 14px;
                    color: #00ffcc;
                    font-style: italic;
                    letter-spacing: 0.5px;
                }
                @media (max-width: 768px) {
                    .container {
                        margin: 20px;
                        padding: 16px;
                    }
                    .header h1 {
                        font-size: 22px;
                    }
                    .content p {
                        font-size: 14px;
                    }
                    .otp {
                        font-size: 28px;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <img src="https://via.placeholder.com/80" alt="Sports Logo" class="logo">
                    <h1>Password Reset</h1>
                </div>
                <div class="content">
                    <p>We've received your request to reset the password for your sports profile. Use the OTP below:</p>
                    <div class="otp">${otp}</div>
                    <p>If you didn't make this request, ignore this email or contact support immediately.</p>
                </div>
                <div class="footer">
                    <p>Need help? <a href="mailto:support@sportsapp.com">Contact Support</a></p>
                    <p>&copy; 2023 SportsPro Inc. All rights reserved.</p>
                    <div class="sports-tagline">"Compete. Achieve. Excel."</div>
                </div>
            </div>
        </body>
        </html>
      `,
    };

    await this.transporter.sendMail(mailOptions);
    return otp;
  }
}