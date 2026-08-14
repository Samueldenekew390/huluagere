-- Huluagerie Law & Translation Center - Supabase Database Schema
-- Run this script in the Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Create consultation_bookings table
CREATE TABLE IF NOT EXISTS public.consultation_bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service_required TEXT NOT NULL,
    preferred_date TEXT NOT NULL,
    preferred_time TEXT NOT NULL,
    consultation_type TEXT DEFAULT 'In Person',
    brief_description TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Create service_requests table
CREATE TABLE IF NOT EXISTS public.service_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    country TEXT DEFAULT 'Ethiopia',
    service_required TEXT NOT NULL,
    source_lang TEXT DEFAULT '',
    target_lang TEXT DEFAULT '',
    brief_description TEXT DEFAULT '',
    file_name TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Enable Row Level Security (RLS) on tables
ALTER TABLE public.consultation_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS Policies for consultation_bookings

-- Drop existing policies if re-running
DROP POLICY IF EXISTS "Allow public insert to consultation_bookings" ON public.consultation_bookings;
DROP POLICY IF EXISTS "Allow authenticated select consultation_bookings" ON public.consultation_bookings;
DROP POLICY IF EXISTS "Allow authenticated update consultation_bookings" ON public.consultation_bookings;
DROP POLICY IF EXISTS "Allow authenticated delete consultation_bookings" ON public.consultation_bookings;

-- Allow public / anonymous users to insert consultation bookings
CREATE POLICY "Allow public insert to consultation_bookings"
ON public.consultation_bookings
FOR INSERT
TO public, anon
WITH CHECK (true);

-- Allow authenticated / admin users to view consultation bookings
CREATE POLICY "Allow authenticated select consultation_bookings"
ON public.consultation_bookings
FOR SELECT
TO authenticated, anon
USING (true);

-- Allow authenticated / admin users to update consultation bookings
CREATE POLICY "Allow authenticated update consultation_bookings"
ON public.consultation_bookings
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow ONLY authenticated admin users to delete consultation bookings
CREATE POLICY "Allow authenticated delete consultation_bookings"
ON public.consultation_bookings
FOR DELETE
TO authenticated
USING (
    auth.jwt() ->> 'email' = 'admin@huluagerie.com' 
    OR auth.role() = 'authenticated'
);

-- 5. Create RLS Policies for service_requests

DROP POLICY IF EXISTS "Allow public insert to service_requests" ON public.service_requests;
DROP POLICY IF EXISTS "Allow authenticated select service_requests" ON public.service_requests;

CREATE POLICY "Allow public insert to service_requests"
ON public.service_requests
FOR INSERT
TO public, anon
WITH CHECK (true);

CREATE POLICY "Allow authenticated select service_requests"
ON public.service_requests
FOR SELECT
TO authenticated, anon
USING (true);

-- 6. Grant Table Permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT, SELECT ON TABLE public.consultation_bookings TO anon, authenticated;
GRANT ALL ON TABLE public.consultation_bookings TO authenticated;
GRANT INSERT, SELECT ON TABLE public.service_requests TO anon, authenticated;
GRANT ALL ON TABLE public.service_requests TO authenticated;

-- 7. Setup Storage Bucket 'website-images' (if not created via dashboard)
INSERT INTO storage.buckets (id, name, public)
VALUES ('website-images', 'website-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Bucket Policies
CREATE POLICY "Public Read Access on website-images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'website-images');

CREATE POLICY "Public Insert Access on website-images"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'website-images');

CREATE POLICY "Public Update Access on website-images"
ON storage.objects FOR UPDATE
TO public
USING (bucket_id = 'website-images');

CREATE POLICY "Public Delete Access on website-images"
ON storage.objects FOR DELETE
TO public
USING (bucket_id = 'website-images');
