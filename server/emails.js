// The details the website fills into its automatic emails, keyed by the words in brackets in each draft.
const naira = n => '₦' + Math.round(n).toLocaleString('en-GB');

// what an order fills in: used by the order confirmation and by emails sent from an order in the admin panel
const orderFields = o => ({
  'first name': String(o.name || '').split(' ')[0],
  'order number': o.number,
  items: (o.items || []).map(x => `${x.name} ${x.s} ${String(x.l).replace('″', ' inches')} × ${x.q}`).join(', '),
  discount: o.discount ? '–' + naira(o.discount) : 'None',
  delivery: o.delivery ? naira(o.delivery) : 'Free',
  total: naira(o.total),
  address: `${o.name}, ${o.address}, ${o.area}, ${o.city === 'lagos' ? 'Lagos' : 'Ibadan'}`,
  'delivery time': o.city === 'lagos' ? 'Orders in Lagos are delivered within 24 to 48 hours.' : 'Orders to Ibadan take 2 to 5 working days.',
});
const welcome = first => ({'first name': first});
const signup = (first, unsubscribeUrl) => ({'first name': first, 'unsubscribe link': unsubscribeUrl});
const reset = (first, resetUrl) => ({'first name': first, 'reset link': resetUrl});

module.exports = {orderFields, welcome, signup, reset, naira};
