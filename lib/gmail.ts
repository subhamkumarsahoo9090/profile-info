export function openGmailCompose({ to, subject, body }: { to: string; subject: string; body: string }) {
	const params = new URLSearchParams({ view: 'cm', fs: '1', to, su: subject, body });
	const url = `https://mail.google.com/mail/?${params.toString().replace(/\+/g, '%20')}`;
	const win = window.open(url, '_blank');
	if (win) win.opener = null;
	else window.location.href = url;
}
