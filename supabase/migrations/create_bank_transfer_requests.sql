-- Create bank_transfer_requests table
CREATE TABLE IF NOT EXISTS public.bank_transfer_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  plan_type TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  bank_name TEXT NOT NULL,
  reference_code TEXT NOT NULL,
  receipt_url TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status = ANY (ARRAY['pending', 'approved', 'rejected'])),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  reviewed_at TIMESTAMPTZ,
  CONSTRAINT bank_transfer_requests_pkey PRIMARY KEY (id),
  CONSTRAINT bank_transfer_requests_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE,
  CONSTRAINT bank_transfer_requests_reference_code_key UNIQUE (reference_code)
);

-- Enable RLS
ALTER TABLE public.bank_transfer_requests ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist to allow clean re-runs
DROP POLICY IF EXISTS "Users can insert their own bank transfer requests" ON public.bank_transfer_requests;
DROP POLICY IF EXISTS "Users can view their own bank transfer requests" ON public.bank_transfer_requests;
DROP POLICY IF EXISTS "Admins can manage all bank transfer requests" ON public.bank_transfer_requests;

-- RLS Policies
CREATE POLICY "Users can insert their own bank transfer requests" 
  ON public.bank_transfer_requests FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own bank transfer requests" 
  ON public.bank_transfer_requests FOR SELECT 
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all bank transfer requests" 
  ON public.bank_transfer_requests FOR ALL 
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'super_admin'
    )
  );
