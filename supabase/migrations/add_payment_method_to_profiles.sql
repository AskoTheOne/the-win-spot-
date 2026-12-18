-- Add payment_method column to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS payment_method TEXT DEFAULT 'card';
