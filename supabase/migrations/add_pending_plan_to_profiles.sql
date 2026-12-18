-- Add pending_plan_type column to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS pending_plan_type TEXT DEFAULT NULL;
