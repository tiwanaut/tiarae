-- TIARAE database. Run once against a new, empty Postgres database.
create table if not exists customers (
  id serial primary key,
  email text not null unique,
  first text not null default '',
  last text not null default '',
  pass_hash text not null,
  newsletter boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists subscribers (
  email text primary key,
  source text not null default 'site',
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

create table if not exists orders (
  id serial primary key,
  number text unique,
  reference text not null unique,
  email text not null,
  phone text not null,
  name text not null,
  address text not null,
  area text not null,
  city text not null check (city in ('lagos', 'ibadan')),
  deliver_to text not null default 'me',
  items jsonb not null,
  subtotal integer not null,
  discount integer not null default 0,
  code text,
  delivery integer not null,
  total integer not null,
  status text not null default 'Awaiting payment',
  notes text,
  customer_id integer references customers(id),
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists orders_status on orders (status);
create index if not exists orders_email on orders (lower(email));

create table if not exists reviews (
  id serial primary key,
  body text not null,
  name text not null,
  place text not null default '',
  stars integer not null default 5 check (stars between 1 and 5),
  visible boolean not null default true,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists settings (
  key text primary key,
  value jsonb not null
);

create table if not exists resets (
  token_hash text primary key,
  customer_id integer not null references customers(id),
  expires_at timestamptz not null,
  used boolean not null default false
);

-- Starting reviews: the four supplied by TIARAE and three kept from the original site.
insert into reviews (body, name, place, stars, sort)
select * from (values
  ('Yes, I have received the order! Everything arrived safely, and the attachment looks good. Thank you so much for the excellent service and smooth delivery. I really appreciate your help! 😊', 'Loveth', 'Ajah', 5, 1),
  ('My braider asked where I got it. No tangling at all, and the curls held for six weeks.', 'Ada', 'Lekki', 4, 2),
  ('Heyy! Just wanted to let you know that I’ve received my order; I’m soo happy with the hair!', 'Emily', 'United Kingdom', 5, 3),
  ('Exactly the shade in the photos, which is the first time that has happened to me online.', 'Tolu', 'Yaba', 5, 4),
  ('Thank you so much, love the quality and the color combination ❤️❤️❤️', 'Mosope', 'Ajah', 5, 5),
  ('I have reordered three times and the quality is the same every time.', 'Funmi', 'Gbagada', 4, 6),
  ('Such beautiful bundles, gorgeous colour and great quality! My hairstylist mentioned these were the best french curl bundles she’d worked with and even had to place an order for herself; I’ll definitely be repurchasing! ❤️', 'Moyin', 'United Kingdom', 5, 7)
) as v(body, name, place, stars, sort)
where not exists (select 1 from reviews);

-- The website reads the database directly. Row level security with no policies keeps
-- every table closed to Supabase's public Data API.
alter table customers enable row level security;
alter table subscribers enable row level security;
alter table orders enable row level security;
alter table reviews enable row level security;
alter table settings enable row level security;
alter table resets enable row level security;

-- photos replaced from the admin panel (the website creates this table itself if it is missing)
create table if not exists images (
  path text primary key,
  mime text not null,
  data bytea not null,
  updated_at timestamptz not null default now()
);
alter table images enable row level security;
