import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { requireEnv } from './env.ts';

export class EmailDeliveryError extends Error {
  constructor(cause: unknown) {
    super('SES could not send the email', { cause });
    this.name = 'EmailDeliveryError';
  }
}

export interface EmailMessage {
  subject: string;
  text: string;
  replyTo?: string;
}

let client: SESv2Client | null = null;

function getConfig() {
  return requireEnv(['SES_REGION', 'SES_ACCESS_KEY_ID', 'SES_SECRET_ACCESS_KEY', 'SES_FROM_EMAIL', 'CONTACT_TO_EMAIL']);
}

function getClient(config: ReturnType<typeof getConfig>): SESv2Client {
  client ??= new SESv2Client({
    region: config.SES_REGION,
    credentials: { accessKeyId: config.SES_ACCESS_KEY_ID, secretAccessKey: config.SES_SECRET_ACCESS_KEY },
  });
  return client;
}

export async function sendContactEmail({ subject, text, replyTo }: EmailMessage): Promise<void> {
  const config = getConfig();
  const command = new SendEmailCommand({
    FromEmailAddress: `Portfolio <${config.SES_FROM_EMAIL}>`,
    Destination: { ToAddresses: [config.CONTACT_TO_EMAIL] },
    ...(replyTo && { ReplyToAddresses: [replyTo] }),
    Content: {
      Simple: {
        Subject: { Data: subject, Charset: 'UTF-8' },
        Body: { Text: { Data: text, Charset: 'UTF-8' } },
      },
    },
  });

  try {
    await getClient(config).send(command);
  } catch (error) {
    throw new EmailDeliveryError(error);
  }
}
