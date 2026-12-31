-- Fix the security advisor warning function_search_path_mutable on
-- public.nominations_force_review. The function body only calls auth.uid(),
-- which is schema-qualified, so an empty search_path does not change behaviour.
-- Not applied yet. Apply only through Supabase MCP apply_migration.
alter function public.nominations_force_review() set search_path = '';
