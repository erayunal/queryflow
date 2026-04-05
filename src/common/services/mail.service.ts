import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('MAIL_HOST') || 'smtp.example.com',
      port: parseInt(this.configService.get('MAIL_PORT') || "587") || 587,
      secure: false,
      auth: {
        user: this.configService.get('MAIL_USER'),
        pass: this.configService.get('MAIL_PASS'),
      },
    });
  }

  async sendMailWithAttachment(to: string, subject: string, text: string, filename: string, content: Buffer) {
    try {
      const info = await this.transporter.sendMail({
        from: '"QueryFlow" <noreply@queryflow.com>',
        to,
        subject,
        text,
        attachments: [
          {
            filename,
            content,
          },
        ],
      });
      this.logger.log(`Message sent: ${info.messageId}`);
      return info;
    } catch (error) {
      this.logger.error(`Error sending mail: ${error.message}`);
      throw error;
    }
  }
}
