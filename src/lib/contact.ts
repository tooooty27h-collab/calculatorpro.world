export const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactMessage(data: ContactMessage): Promise<void> {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Calculator Pro contact: ${data.subject}`,
      from_name: data.name,
      email: data.email,
      name: data.name,
      message: data.message,
    }),
  });

  const body = (await response.json().catch(() => null)) as { success?: boolean } | null;
  if (!response.ok || !body?.success) {
    throw new Error('Message delivery failed');
  }
}
