export function gmailComposeUrl(email: string, subject: string, body?: string): string {
  const base = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`;
  return body ? `${base}&body=${encodeURIComponent(body)}` : base;
}
