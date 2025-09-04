-- Create roles for Supabase
-- NOTE: change to your own passwords for production environments
\set pguser `echo "$POSTGRES_USER"`
\set pgpass `echo "$POSTGRES_PASSWORD"`

CREATE ROLE anon                nologin noinherit;
CREATE ROLE authenticated       nologin noinherit; -- "logged in" user: web_user, app_user, etc
CREATE ROLE service_role        nologin noinherit bypassrls; -- allow developers to create JWT's that bypass their policies

CREATE ROLE supabase_admin      noinherit createrole createdb replication;
CREATE ROLE supabase_auth_admin nologin noinherit;
CREATE ROLE supabase_storage_admin nologin noinherit;
CREATE ROLE supabase_read_only_user nologin noinherit;
CREATE ROLE supabase_replication_admin nologin noinherit;

-- Allow supabase_admin
GRANT ALL PRIVILEGES ON DATABASE postgres TO supabase_admin;
GRANT ALL PRIVILEGES ON SCHEMA public TO supabase_admin;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO supabase_admin;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO supabase_admin;

-- Allow anon, authenticated, and service_role to access api
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;

-- Allow supabase_auth_admin to access auth schema
CREATE SCHEMA IF NOT EXISTS auth AUTHORIZATION supabase_auth_admin;
GRANT CREATE ON DATABASE postgres TO supabase_auth_admin;
ALTER SCHEMA auth OWNER TO supabase_auth_admin;

-- Allow supabase_storage_admin to access storage schema
CREATE SCHEMA IF NOT EXISTS storage AUTHORIZATION supabase_storage_admin;
GRANT CREATE ON DATABASE postgres TO supabase_storage_admin;
ALTER SCHEMA storage OWNER TO supabase_storage_admin;