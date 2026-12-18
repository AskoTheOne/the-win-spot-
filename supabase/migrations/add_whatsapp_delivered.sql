-- Adds whatsapp_delivered tracking to the leads table
ALTER TABLE public.leads 
ADD COLUMN IF NOT EXISTS whatsapp_delivered BOOLEAN DEFAULT FALSE;

-- Optional: Allow the anon/authenticated users to insert into this column if their policy allows
-- But in this update, insert will be handled by a secure Edge/Server API, so RLS policies are fine.
