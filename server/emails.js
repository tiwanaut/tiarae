// Emails are designed in Loops as transactional templates. The site sends each one with the data variables below.
const naira = n => '₦' + Math.round(n).toLocaleString('en-GB');
const greeting = first => first ? `Hello ${first}` : 'Hello';

// CUSTOMER ACCOUNT REGISTRATION EMAIL
const welcome = first => ({greeting: greeting(first)});

// Newsletter subscription confirmation email
const signup = (first, unsubscribeUrl) => ({greeting: greeting(first), unsubscribeUrl});

// Order confirmation, sent once Paystack confirms the payment
const order = o => ({
  greeting: greeting(o.name.split(' ')[0]),
  orderNumber: o.number,
  items: o.items.map(x => `${x.name} ${x.s} ${x.l.replace('″', ' inches')} × ${x.q} ${naira(x.price * x.q)}`).join(', '),
  discount: o.discount ? '–' + naira(o.discount) : 'None',
  delivery: o.delivery ? naira(o.delivery) : 'Free',
  total: naira(o.total),
  address: `${o.name}, ${o.address}, ${o.area}, ${o.city === 'lagos' ? 'Lagos' : 'Ibadan'}`,
  deliveryTime: o.city === 'lagos' ? 'Orders in Lagos are delivered within 24 to 48 hours.' : 'Orders to Ibadan take 2 to 5 working days.',
});

// Password reset
const reset = (first, resetUrl) => ({greeting: greeting(first), resetUrl});

module.exports = {welcome, signup, order, reset, naira};
