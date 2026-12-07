CREATE TABLE public.woic_reasoning_simulations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id uuid NOT NULL,
  review_id uuid NOT NULL REFERENCES public.woic_reasoning_reviews(id) ON DELETE CASCADE,
  item_id text NOT NULL,
  requested_by uuid NOT NULL,
  status text NOT NULL DEFAULT 'running',
  result jsonb,
  error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
GRANT SELECT ON public.woic_reasoning_simulations TO authenticated;
GRANT ALL ON public.woic_reasoning_simulations TO service_role;
ALTER TABLE public.woic_reasoning_simulations ENABLE ROW LEVEL SECURITY;
CREATE POLICY simulations_read ON public.woic_reasoning_simulations FOR SELECT TO authenticated USING (
  private.has_role(auth.uid(), 'super_admin'::app_role) OR (private.has_role(auth.uid(), 'agency_admin'::app_role) AND EXISTS (
    SELECT 1 FROM public.agency_members am WHERE am.agency_id = woic_reasoning_simulations.agency_id AND am.user_id = auth.uid() AND am.is_active)));
CREATE INDEX woic_reasoning_simulations_item ON public.woic_reasoning_simulations (agency_id, item_id, created_at DESC);
CREATE UNIQUE INDEX woic_reasoning_simulations_one_running ON public.woic_reasoning_simulations (item_id) WHERE status = 'running';
CREATE UNIQUE INDEX woic_decisions_reasoning_item ON public.woic_decisions ((source->>'item_id')) WHERE kind = 'reasoning_alternative';