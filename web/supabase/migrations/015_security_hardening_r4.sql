-- Round-4 database function hardening (search_path + execute grants).
-- Idempotent and safe to re-run cleanly.

alter function public.bump_otp_attempts(uuid) set search_path = public;
alter function public.delete_expired_pending_signups() set search_path = public;

revoke all on function public.bump_otp_attempts(uuid) from public, anon, authenticated;
revoke all on function public.delete_expired_pending_signups() from public, anon, authenticated;

grant execute on function public.bump_otp_attempts(uuid) to service_role;
grant execute on function public.delete_expired_pending_signups() to service_role;
