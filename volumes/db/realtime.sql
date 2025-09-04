-- Realtime configuration
CREATE SCHEMA IF NOT EXISTS _realtime AUTHORIZATION supabase_admin;

-- Allow realtime admin user to access _realtime
GRANT CREATE ON DATABASE postgres TO supabase_realtime_admin;
GRANT USAGE ON SCHEMA _realtime TO supabase_realtime_admin;