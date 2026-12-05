-- Push tokens of the mobile app and reports on people's content (Apple 1.2 and Google ask for both). Only ADDS.
create table if not exists push_tokens (
  token text primary key,
  user_id text,
  platform text not null default 'unknown',
  created_at timestamptz not null default now()
);
create table if not exists content_reports (
  id bigserial primary key,
  reporter_id text,
  kind text not null,
  target_id text not null,
  reason text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists blocked_users (
  user_id text not null,
  blocked_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, blocked_id)
);
