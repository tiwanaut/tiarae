// Email templates. The welcome and newsletter emails carry TIARAE's own copy, word for word.
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const naira = n => '₦' + Math.round(n).toLocaleString('en-GB');

const frame = (body, footer = '') => `<!DOCTYPE html><html><body style="margin:0;background:#f6f1eb;font-family:Helvetica,Arial,sans-serif;color:#2b211c">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px">
<tr><td style="padding:36px 40px 8px;font-family:Georgia,serif;font-size:26px;letter-spacing:4px;color:#5a3e2e">TIARAE</td></tr>
<tr><td style="padding:8px 40px 36px;font-size:15px;line-height:1.65">${body}</td></tr></table>
${footer ? `<p style="max-width:560px;font-size:12px;color:#8a7a70;line-height:1.6;margin:18px auto 0">${footer}</p>` : ''}
</td></tr></table></body></html>`;
const p = t => `<p style="margin:0 0 16px">${t}</p>`;
const hello = name => `Hello${name ? ' ' + esc(name) : ''},`;

// TIARAE's own wording for the welcome and newsletter emails, word for word. The admin panel can change it:
// paragraphs are separated by a blank line, a single line break stays a line break, and {first name} is replaced.
const DEFAULT_EMAILS = {
  welcome: {
    subject: "Welcome to TIARAEHAIR! We're Glad You're Here",
    body: `Hello {first name},
Welcome to TIARAEHAIR!

We’re delighted to have you join our community. Your account has been successfully created, and we’re excited to make your hair shopping experience even more enjoyable.

From beautifully defined curls to soft waves and sleek, straight finishes, there’s so much for you to explore.

You can now browse our collections, save your favourite bundles, and conveniently keep track of your orders, all in one place.

We look forward to being part of your next beautiful hairstyle!

Warm regards,
TIARAEHAIR.`,
  },
  newsletter: {
    subject: "You're on the List! Here's What to Look Forward To",
    body: `Hello {first name},

We’re excited to have you on the TIARAEHAIR mailing list.

You’re now among the first to hear about everything happening at TIARAEHAIR, from new collection launches and restock announcements to exclusive offers, special promotions, and exciting brand updates.

There’s always something lovely happening, and we can’t wait to share it all with you.

Thank you for choosing to stay connected with us. We look forward to keeping you in the loop!

With love,
TIARAEHAIR.`,
  },
};
const words = (key, saved) => { const d = DEFAULT_EMAILS[key], s = (saved || {})[key] || {}; return {subject: (s.subject || '').trim() || d.subject, body: (s.body || '').trim() || d.body}; };
const paragraphs = (body, first) => body.replace(/\r/g, '').split(/\n\s*\n/).map(t => t.trim()).filter(Boolean)
  .map(t => p(esc(t).replace(/ ?\{first name\}/gi, first ? ' ' + esc(first) : '').replace(/\n/g, '<br>'))).join('');

// CUSTOMER ACCOUNT REGISTRATION EMAIL
const welcome = (first, saved) => { const w = words('welcome', saved); return {subject: w.subject, html: frame(paragraphs(w.body, first))}; };

// Newsletter subscription confirmation email
const newsletter = (first, unsubscribeUrl, saved) => { const w = words('newsletter', saved); return {subject: w.subject,
  html: frame(paragraphs(w.body, first), `You are receiving this email because you signed up at TIARAEHAIR. <a href="${unsubscribeUrl}" style="color:#8a7a70">Unsubscribe</a>`)}; };

// Order confirmation, sent once Paystack confirms the payment
const orderConfirmed = o => ({
  subject: `Your TIARAEHAIR order ${o.number} is confirmed`,
  html: frame([
    p(hello(o.name.split(' ')[0])),
    p(`Thank you for your order. Your payment has been received and we have started processing order <b>${esc(o.number)}</b>.`),
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px;font-size:14px">${o.items.map(x => `<tr><td style="padding:6px 0">${esc(x.name)}, ${esc(x.s)}, ${esc(x.l.replace('″', ' inches'))} × ${x.q}</td><td align="right">${naira(x.price * x.q)}</td></tr>`).join('')}
      ${o.discount ? `<tr><td style="padding:6px 0">Discount</td><td align="right">–${naira(o.discount)}</td></tr>` : ''}
      <tr><td style="padding:6px 0">Delivery</td><td align="right">${o.delivery ? naira(o.delivery) : 'Free'}</td></tr>
      <tr><td style="padding:10px 0;border-top:1px solid #eadfd5"><b>Total paid</b></td><td align="right" style="border-top:1px solid #eadfd5"><b>${naira(o.total)}</b></td></tr></table>`,
    p(`Delivering to: ${esc(o.name)}, ${esc(o.address)}, ${esc(o.area)}, ${o.city === 'lagos' ? 'Lagos' : 'Ibadan'}.`),
    p(o.city === 'lagos' ? 'Orders in Lagos are delivered within 24 to 48 hours.' : 'Orders to Ibadan take 2 to 5 working days.'),
    p('If you have any questions, please message us on Instagram at @tiaraehairco.'),
    p('Warm regards,<br>TIARAEHAIR.'),
  ].join('')),
});

// Password reset
const reset = (first, url) => ({
  subject: 'Reset your TIARAEHAIR password',
  html: frame([
    p(hello(first)),
    p('We received a request to reset the password for your TIARAEHAIR account. Please use the link below to choose a new password. The link expires in one hour.'),
    p(`<a href="${url}" style="display:inline-block;background:#5a3e2e;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:24px">Reset password</a>`),
    p('If you did not request this, you can ignore this email and your password will stay the same.'),
    p('Warm regards,<br>TIARAEHAIR.'),
  ].join('')),
});

module.exports = {DEFAULT_EMAILS, welcome, newsletter, orderConfirmed, reset, esc, naira};
