// Email drafts in TIARAE's own voice.
// type: auto (sent by the website), customer (sent to one person from the admin panel), list (sent to the mailing list).
// Words in curly brackets are filled in when the email is sent. These fill themselves in:
//   first name, order number, items, discount, delivery, total, address, delivery time, shop link, reset link, unsubscribe link
// Anything else in brackets, such as {shade} or {code}, is typed in before sending.
const SIGN = 'Warm regards,\nTIARAEHAIR.';
const LOVE = 'With love,\nTIARAEHAIR.';
const HELP = 'If you have any questions, please message us on Instagram at @tiaraehairco. We reply within a working day.';

const d = (type, id, name, when, subject, preview, body) => ({id, type, name, when, subject, preview, body: body.trim()});

const DRAFTS = [
  // ---------- sent automatically by the website ----------
  d('auto', 'order', 'Order confirmed', 'Sent when Paystack confirms a payment',
    'Your TIARAEHAIR order {order number} is confirmed', 'Thank you for your order. Here are the details.', `
Hello {first name},

Thank you for shopping with TIARAEHAIR! Your payment has been received, and we’ve started processing order {order number}.

Items: {items}
Discount: {discount}
Delivery: {delivery}
Total paid: {total}

Delivering to: {address}.

{delivery time} We’ll be in touch as soon as your order is on its way.

${HELP}

${SIGN}`),

  d('auto', 'welcome', 'Welcome', 'Sent when someone creates an account',
    'Welcome to TIARAEHAIR! We’re glad you’re here', 'Your account has been successfully created.', `
Hello {first name},
Welcome to TIARAEHAIR!

We’re delighted to have you join our community. Your account has been successfully created, and we’re excited to make your hair shopping experience even more enjoyable.

From beautifully defined curls to soft waves and sleek, straight finishes, there’s so much for you to explore.

You can now browse our collections, save your favourite bundles, and conveniently keep track of your orders, all in one place.

We look forward to being part of your next beautiful hairstyle!

${SIGN}`),

  d('auto', 'signup', 'Mailing list', 'Sent when someone joins the mailing list',
    'You’re on the list! Here’s what to look forward to', 'Thank you for joining the TIARAEHAIR mailing list.', `
Hello {first name},

We’re excited to have you on the TIARAEHAIR mailing list.

You’re now among the first to hear about everything happening at TIARAEHAIR, from new collection launches and restock announcements to exclusive offers, special promotions, and exciting brand updates.

There’s always something lovely happening, and we can’t wait to share it all with you.

Thank you for choosing to stay connected with us. We look forward to keeping you in the loop!

${LOVE}

You are receiving this email because you signed up at TIARAEHAIR. To unsubscribe, visit {unsubscribe link}`),

  d('auto', 'reset', 'Password reset', 'Sent when a customer selects Forgot password',
    'Reset your TIARAEHAIR password', 'Use the link inside to choose a new password.', `
Hello {first name},

We received a request to reset the password for your TIARAEHAIR account. Please use the link below to choose a new password. The link expires in one hour.

{reset link}

If you did not request this, you can ignore this email and your password will stay the same.

${SIGN}`),

  // ---------- to one customer ----------
  d('customer', 'on-its-way', 'On its way', 'When the rider collects an order',
    'Your TIARAEHAIR order is on its way!', 'Your bundles will be with you soon.', `
Hello {first name},

Good news! Your order {order number} has left us and is on its way to you.

We’re delivering to {address}. Please keep your phone close, as the rider may call when they arrive.

{delivery time} It won’t be long now!

We hope you love your new bundles as much as we loved packing them for you.

${HELP}

${SIGN}`),

  d('customer', 'to-braider', 'To braider', 'When an order is being delivered to the customer’s braider',
    'Your TIARAEHAIR order is on its way to your braider', 'Everything will be ready for your appointment.', `
Hello {first name},

Your order {order number} is on its way to your braider at {address}.

We’re delivering it straight to them, so everything will be ready and waiting for your appointment. {delivery time}

We can’t wait to see the finished look! Once your install is done, tag @tiaraehairco on Instagram for a chance to be featured.

${SIGN}`),

  d('customer', 'delivered', 'Delivered', 'Once an order has arrived',
    'Your TIARAEHAIR order has arrived!', 'A few tips to keep your braids looking their best.', `
Hello {first name},

Your order {order number} has been delivered, and we hope you love it!

Here are a few tips to help your braids look as good weeks later as they do on install day:
• Mist the hair lightly with water and apply oil sheen before braiding.
• Section the bundles as you install, to make the process smoother.
• Wrap your braids in a satin scarf and bonnet at night.
• Avoid heavy or greasy products that cause build-up.

You’ll find the full routine in our hair guide at {shop link}/guide.html.

Once your install is done, we’d love to see it! Tag @tiaraehairco on Instagram for a chance to be featured.

${SIGN}`),

  d('customer', 'review', 'Review request', 'A few weeks after delivery',
    'How are your braids holding up?', 'We’d love to hear what you think.', `
Hello {first name},

It’s been a few weeks since your TIARAEHAIR order arrived, and we’d love to know how your braids are holding up.

Did the hair feel easy to work with? How is it wearing so far? Is the shade just as you expected?

Simply reply to this email or message us on Instagram at @tiaraehairco. Your feedback shapes what we do next, and we read every piece of feedback you send us.

Thank you for being part of the TIARAEHAIR community!

${SIGN}`),

  d('customer', 'delay', 'Delivery delay', 'When an order will arrive later than promised',
    'An update on your TIARAEHAIR order', 'Your order is taking a little longer than expected.', `
Hello {first name},

We’re so sorry, but your order {order number} is taking a little longer than expected to reach you. {reason}

We now expect it to arrive by {new delivery date}, and we’ll let you know the moment it’s on its way.

We know how important it is to have your hair ready in time for your appointment. If this delay causes you any trouble, please message us on Instagram at @tiaraehairco and we’ll do our very best to help.

Thank you so much for your patience and understanding.

${SIGN}`),

  d('customer', 'out-of-stock', 'Out of stock', 'When an ordered shade has run out',
    'About your TIARAEHAIR order {order number}', 'Please let us know how you’d like us to proceed.', `
Hello {first name},

Thank you for your order. We’re so sorry, but {texture} in {shade} has sold out faster than we expected, and we don’t have enough to complete your order.

We’d love to make this right, so here are your options:
• Choose another shade, and we’ll send it straight away.
• Wait for the restock, which we expect around {restock date}.
• Receive a full refund for the item.

Simply reply to this email or message us on Instagram at @tiaraehairco to let us know what you’d prefer. If you’d like help choosing a similar shade, we’ll happily help.

We truly appreciate your patience.

${SIGN}`),

  d('customer', 'awaiting-payment', 'Payment pending', 'When checkout was started but not paid',
    'Your TIARAEHAIR bundles are waiting for you', 'It looks like your payment wasn’t completed.', `
Hello {first name},

We noticed you started an order with us, but the payment wasn’t completed.

Your bundles haven’t been reserved yet, so if you’d still like them, you can return to the shop and check out at {shop link}.

If something went wrong at checkout, or you have a question about your shade or how many bundles you need, message us on Instagram at @tiaraehairco and we’ll happily help.

${SIGN}`),

  d('customer', 'confirm-details', 'Confirm details', 'When an address or phone number needs checking',
    'Please confirm your delivery details', 'We need a quick check before we send your order.', `
Hello {first name},

We’re getting your order {order number} ready, and we just need to confirm a few details before it goes out.

{question}

Simply reply to this email or message us on Instagram at @tiaraehairco, and we’ll send your order as soon as we hear from you.

Thank you!

${SIGN}`),

  d('customer', 'issue-received', 'Order issue', 'When a customer reports a damaged or wrong item',
    'We’re sorry about your order', 'We’ll put this right for you.', `
Hello {first name},

Thank you for letting us know, and we’re so sorry about the problem with your order {order number}. We’ll put it right.

To help us check it quickly, please reply to this email with clear photos of the item and its packaging. Please send these within 7 days of delivery.

Once we’ve checked everything, you can choose an exchange or a refund, whichever you prefer.

${SIGN}`),

  d('customer', 'exchange', 'Exchange confirmed', 'When a replacement is being sent',
    'Your exchange is confirmed', 'Your replacement is on its way.', `
Hello {first name},

Thank you for your patience. We’ve checked your order {order number}, and we’re sending you a replacement: {replacement}.

{delivery time} We’ll let you know as soon as it’s on its way.

We’re sorry again for the trouble, and we hope you love your new bundles.

${SIGN}`),

  d('customer', 'refund', 'Refund processed', 'Once a refund has been made in Paystack',
    'Your TIARAEHAIR refund has been processed', 'Your refund is on its way back to you.', `
Hello {first name},

We’ve processed a refund of {refund amount} for your order {order number}. It will be returned to the card or account you paid with.

Depending on your bank, it may take a few working days to appear.

We’re sorry this order didn’t work out, and we hope to see you again soon.

${SIGN}`),

  d('customer', 'cancelled', 'Cancelled', 'When an order is cancelled',
    'Your TIARAEHAIR order {order number} has been cancelled', 'Your order has been cancelled.', `
Hello {first name},

Your order {order number} has been cancelled. {reason}

If a payment was taken, it will be refunded to the card or account you paid with, and depending on your bank, it may take a few working days to appear.

If you didn’t expect this, or you’d like to place a new order, message us on Instagram at @tiaraehairco and we’ll happily help.

${SIGN}`),

  d('customer', 'final-sale', 'Return request', 'When someone asks to return hair for a change of mind',
    'About your return request', 'Our returns policy and how we can help.', `
Hello {first name},

Thank you for getting in touch about your order {order number}.

Because hair is a hygiene-sensitive product, all sales are final, and we’re unable to accept returns, exchanges or refunds for a change of mind, personal preference, or a colour, length or product chosen by mistake. We know this isn’t the answer you were hoping for, and we’re sorry.

If the hair arrived damaged or isn’t what you ordered, please reply with clear photos within 7 days of delivery, and we’ll put it right with an exchange or a refund.

For your next order, we’d love to help you choose. Message us on Instagram at @tiaraehairco, and we’ll happily guide you to the perfect shade and length.

${SIGN}`),

  d('customer', 'advice', 'Help choosing', 'When someone asks which hair or how many bundles to buy',
    'Helping you choose your perfect bundles', 'Our recommendation for your style.', `
Hello {first name},

Thank you for reaching out! We’re delighted to help you find the perfect hair for your next style.

For {style}, we recommend {texture} in {shade}. You’ll need {bundles} bundles for the look you described.

Every shade is photographed in daylight, so the colour you see is the colour you receive. You can see it here: {shop link}/shop.html

If you’d like to check the number of bundles yourself, our bundle guide is at {shop link}/#bundles.

We can’t wait to see your finished look!

${SIGN}`),

  d('customer', 'back-in-stock', 'Back in stock', 'When a customer asked to hear about a restock',
    '{shade} is back in stock!', 'The shade you asked about is available again.', `
Hello {first name},

You asked us to let you know, so here it is: {texture} in {shade} is back in stock!

Popular shades sell out quickly, so we wanted you to hear first. You can order yours at {shop link}/shop.html.

${HELP}

${SIGN}`),

  d('customer', 'thank-you', 'Repeat customer', 'After someone orders again',
    'Thank you for shopping with us again!', 'A little thank you from TIARAEHAIR.', `
Hello {first name},

We noticed this isn’t your first TIARAEHAIR order, and we just wanted to say a huge thank you!

It means so much to us that you keep coming back. Order after order, the hair is the same, so each install matches the last.

As a thank you, here’s {percentage}% off your next order. Simply use the code {code} at checkout.

We look forward to being part of your next beautiful hairstyle!

${SIGN}`),

  // ---------- to the mailing list ----------
  d('list', 'launch', 'New collection', 'When a new texture or collection launches',
    'Introducing {collection name}: our newest collection is here!', 'Something beautiful has just arrived.', `
Hello {first name},

We’re so excited to share something new with you. Meet {collection name}, the newest addition to the TIARAEHAIR family!

{description}

Like every TIARAEHAIR texture, each shade is photographed in daylight, so the colour you see is the colour you receive.

Be among the first to try it at {shop link}/shop.html.

We can’t wait to see how you style it!

${LOVE}`),

  d('list', 'restock', 'Restock', 'When popular shades are back',
    'It’s back! Your favourite shades are restocked', 'The shades you’ve been waiting for are back.', `
Hello {first name},

You asked, and we listened! {restocked shades} are back in stock.

These shades sold out quickly last time, so if you’ve had your eye on them, now is the time.

Shop the restock at {shop link}/shop.html.

${LOVE}`),

  d('list', 'new-shades', 'New shades', 'When new colours are added',
    'New shades just landed!', 'Fresh colours to try for your next install.', `
Hello {first name},

There’s always something lovely happening at TIARAEHAIR, and today it’s new shades!

{texture} now comes in {new shades}. Whether you’re after something soft and natural or bold and bright, there’s a shade for every look.

Every shade is photographed in daylight, so the colour you choose is the colour that arrives.

Explore the new shades at {shop link}/shop.html.

${LOVE}`),

  d('list', 'offer', 'Offer', 'For a discount on the whole shop',
    '{percentage}% off, just for you!', 'A special offer for our mailing list.', `
Hello {first name},

As one of our subscribers, you get first access to our offers, and this one is special.

Enjoy {percentage}% off your order with the code {code} at checkout. The offer ends on {end date}.

From beautifully defined curls to soft waves and sleek, straight finishes, now is the perfect time to stock up for your next style.

Shop now at {shop link}/shop.html.

${LOVE}`),

  d('list', 'last-chance', 'Offer ending', 'The day before an offer ends',
    'Last chance! Your {percentage}% off ends tomorrow', 'Don’t miss out on your discount.', `
Hello {first name},

Just a friendly reminder that your {percentage}% off ends tomorrow!

Use the code {code} at checkout before {end date} to get your discount.

If you’ve been planning your next install, now is the perfect time to get your hair ready.

Shop now at {shop link}/shop.html.

${LOVE}`),

  d('list', 'free-delivery', 'Free delivery', 'To remind subscribers about free Lagos delivery',
    'Free delivery in Lagos on orders over ₦100,000', 'Stock up and save on delivery.', `
Hello {first name},

Did you know that delivery in Lagos is free on orders over ₦100,000?

It’s the perfect time to stock up for your next few installs, or to shop together with a friend. Lagos orders arrive within 24 to 48 hours, and we also deliver to Ibadan, where orders take 2 to 5 working days.

Not sure how many bundles you need? Our bundle guide will help you work it out: {shop link}/#bundles

Shop now at {shop link}/shop.html.

${LOVE}`),

  d('list', 'festive', 'Festive', 'Late November or early December',
    'Get festive-ready with TIARAEHAIR!', 'Order early so your hair is ready for the season.', `
Hello {first name},

The festive season is almost here, and with it come weddings, owambes, family gatherings and so many beautiful moments to celebrate.

Whatever is on your calendar, make sure your braids are ready for it. Braids aren’t just an everyday or convenience hairstyle. They are a versatile, sophisticated choice for any occasion!

To make sure your hair arrives in time, please place your order by {last order date}.

Shop the collection at {shop link}/shop.html.

Wishing you a joyful and beautiful season!

${LOVE}`),

  d('list', 'new-year', 'New year', 'Early January',
    'New year, new braids!', 'Start the year with a fresh new look.', `
Hello {first name},

Happy New Year from all of us at TIARAEHAIR!

Thank you so much for being part of our community this past year. Every order, every message and every install you’ve shared with us has meant the world.

If a fresh new look is on your list for the year ahead, we’d love to help you find it. From soft waves to defined curls and sleek, straight finishes, there’s so much for you to explore.

Shop now at {shop link}/shop.html.

Here’s to a beautiful year ahead!

${LOVE}`),

  d('list', 'valentines', 'Valentine’s', 'Early February',
    'Fall in love with your braids this Valentine’s', 'Treat yourself to a beautiful new look.', `
Hello {first name},

This Valentine’s Day, why not show yourself a little love?

Whether you have special plans or simply want to feel your best, a fresh install is the perfect way to treat yourself. Our bundles are thoughtfully selected for quality and style, so your braids look beautiful from the first day to the last week of wear.

Shop now at {shop link}/shop.html.

Wishing you a lovely Valentine’s Day!

${LOVE}`),

  d('list', 'mothers-day', 'Mother’s Day', 'Before Mothering Sunday',
    'Celebrate the special women in your life', 'Treat Mum to something beautiful this Mother’s Day.', `
Hello {first name},

Mother’s Day is coming up on {date}, and it’s the perfect time to celebrate the special women who mean so much to us.

Treat your mum, or yourself, to beautiful new bundles for her next style. Choose “My braider” at checkout and we’ll send the hair straight to her braider.

To make sure it arrives in time, please order by {last order date}.

Shop now at {shop link}/shop.html.

Happy Mother’s Day to every amazing mum in our community!

${LOVE}`),

  d('list', 'black-friday', 'Black Friday', 'Late November',
    'Our Black Friday offer is here!', 'Our biggest offer of the year starts now.', `
Hello {first name},

It’s here! For Black Friday, enjoy {percentage}% off with the code {code} at checkout.

The offer runs until {end date}, and popular shades sell out quickly, so we recommend getting your order in early.

This is the perfect time to stock up for the festive season ahead.

Shop now at {shop link}/shop.html.

${LOVE}`),

  d('list', 'back-to-school', 'Back to school', 'Before the new school term',
    'Back-to-school braids, sorted!', 'Neat, long-lasting styles for the new term.', `
Hello {first name},

A new school term is just around the corner, and we know how important it is to have neat, long-lasting braids ready for the first day.

Our bundles are light, soft and easy for braiders to work with, and they stay neat for weeks, so there’s one less thing to think about during the busy start of term.

To have the hair in time for braiding, please order by {last order date}.

Shop now at {shop link}/shop.html.

Wishing every student a wonderful new term!

${LOVE}`),

  d('list', 'care-tips', 'Care tips', 'Any time, as a helpful newsletter',
    'How to keep your braids looking fresh for longer', 'Our favourite tips for beautiful, long-lasting braids.', `
Hello {first name},

We want your braids to look as good weeks later as they do on install day, so here are our favourite tips.

Before and during your install:
• Mist the hair lightly with water and apply oil sheen before braiding.
• Section the bundles as you install, to make the process smoother.

Every day:
• Wrap your braids in a satin scarf and bonnet at night.
• Keep your scalp clean and avoid product build-up.
• Use oil sheen to keep your braids looking shiny.
• Use a lightweight mousse to tame frizz and keep a clean finish.

Try to avoid:
• Heavy or greasy products that cause build-up.
• Tying your braids up too tightly, as this can create unnecessary tension.

You’ll find the full routine in our hair guide at {shop link}/guide.html.

${LOVE}`),

  d('list', 'bundle-guide', 'Bundle guide', 'To help subscribers plan their next order',
    'How many bundles do you need?', 'Work out exactly how much hair your style needs.', `
Hello {first name},

One of the questions we hear most is “How many bundles do I need?”

The answer depends on your style, the length you want and how full you like your braids. That’s why we created our bundle guide. Simply fill in a few details, and it will tell you exactly how many bundles to buy.

Try it here: {shop link}/#bundles

Still unsure? Message us on Instagram at @tiaraehairco, and we’ll happily help you choose.

${LOVE}`),

  d('list', 'community', 'Community', 'To share customer installs',
    'Your installs, our favourite part!', 'See how our community is styling TIARAEHAIR.', `
Hello {first name},

One of our favourite things is seeing the beautiful styles you create with TIARAEHAIR.

{featured installs}

At the heart of TIARAE is a desire to celebrate braids and the confidence they bring, and your installs remind us why we started.

Want to be featured next? Tag @tiaraehairco on Instagram when you share your look.

${LOVE}`),

  d('list', 'new-city', 'New city', 'When delivery opens in a new city',
    'We now deliver to {city}!', 'TIARAEHAIR is now available in {city}.', `
Hello {first name},

We have some exciting news! TIARAEHAIR now delivers to {city}.

Orders to {city} take {delivery time}, and you’ll see the exact delivery fee at checkout before you pay.

Thank you for your patience while we worked on this. We’re one step closer to nationwide delivery, and we’ll keep you in the loop as we grow.

Shop now at {shop link}/shop.html.

${LOVE}`),

  d('list', 'coming-soon', 'Coming soon', 'A few days before a launch',
    'Something new is coming…', 'We can’t wait to share it with you.', `
Hello {first name},

We’ve been working on something special, and we can hardly keep it to ourselves!

{hint}

As a subscriber, you’ll be the first to know when it arrives on {launch date}. Keep an eye on your inbox.

${LOVE}`),

  d('list', 'missed-you', 'We miss you', 'For subscribers who haven’t ordered in a while',
    'We’ve missed you!', 'A little something to welcome you back.', `
Hello {first name},

It’s been a while, and we’ve missed you!

A lot has been happening at TIARAEHAIR, from new shades to restocks of your favourites. We’d love to help you with your next beautiful hairstyle.

To welcome you back, here’s {percentage}% off your next order with the code {code}. The offer ends on {end date}.

Shop now at {shop link}/shop.html.

${LOVE}`),

  d('list', 'feedback', 'Feedback', 'To ask the community for ideas',
    'We’d love to hear from you', 'Help us shape what comes next.', `
Hello {first name},

At TIARAEHAIR, we listen to every customer and keep looking for ways to do better. Your feedback shapes what we do next, so we’d love to hear from you.

Which textures or shades would you like to see next? Is there anything that would make shopping with us even easier?

Simply reply to this email or message us on Instagram at @tiaraehairco. We read every piece of feedback you send us.

Thank you for being part of our community!

${LOVE}`),

  d('list', 'anniversary', 'Anniversary', 'On TIARAE’s anniversary',
    'Thank you for {years} with TIARAEHAIR!', 'Celebrating our community.', `
Hello {first name},

Today, TIARAEHAIR turns {years}, and we couldn’t have done it without you!

TIARAE was created with a simple belief: every woman deserves access to beautiful, high-quality braiding hair, without compromise. Thank you for trusting us with your hair and for being part of a community that celebrates braids and the confidence they bring.

To say thank you, enjoy {percentage}% off with the code {code} until {end date}.

Shop now at {shop link}/shop.html.

Here’s to many more beautiful hairstyles together!

${LOVE}`),
];

// an emoji at the end of each subject
const EMOJI = {order: '🛍️', welcome: '✨', signup: '💌', reset: '🔐',
  'on-its-way': '🚚', 'to-braider': '💇🏾‍♀️', delivered: '📦', review: '💬', delay: '⏳', 'out-of-stock': '📩',
  'awaiting-payment': '🛒', 'confirm-details': '📍', 'issue-received': '🤍', exchange: '🔄', refund: '💳', cancelled: '📋',
  'final-sale': '🤎', advice: '💁🏾‍♀️', 'back-in-stock': '🎉', 'thank-you': '💛',
  launch: '✨', restock: '🙌🏾', 'new-shades': '🎨', offer: '🏷️', 'last-chance': '⏰', 'free-delivery': '🚚', festive: '🎄',
  'new-year': '🥂', valentines: '❤️', 'mothers-day': '💐', 'black-friday': '🖤', 'back-to-school': '🎒', 'care-tips': '💆🏾‍♀️',
  'bundle-guide': '📏', community: '📸', 'new-city': '📍', 'coming-soon': '👀', 'missed-you': '🤍', feedback: '💭', anniversary: '🎂'};
DRAFTS.forEach(x => { if (EMOJI[x.id]) x.subject += ' ' + EMOJI[x.id]; });

// placeholders filled in by the website itself
const AUTO_FIELDS = ['first name', 'order number', 'items', 'discount', 'delivery', 'total', 'address', 'delivery time', 'shop link', 'reset link', 'unsubscribe link'];
const fields = text => [...new Set([...String(text).matchAll(/\{([a-z][a-z ]*)\}/gi)].map(m => m[1].toLowerCase()))];
const camel = f => f.replace(/ (\w)/g, (_, c) => c.toUpperCase());

module.exports = {DRAFTS, AUTO_FIELDS, fields, camel};
