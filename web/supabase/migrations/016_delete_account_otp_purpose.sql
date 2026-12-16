-- 016: allow 'delete-account' OTPs (Settings > Delete account email
-- code). Same shape as 012: widen the purpose CHECK.
alter table public.lp_auth_otp drop constraint if exists lp_auth_otp_purpose_check;
alter table public.lp_auth_otp add constraint lp_auth_otp_purpose_check check (purpose in ('signup', 'signin', '2fa', 'delete-repo', 'delete-account'));
