-- Phase 08 — Reviews, Ratings, Replies, Reactions, Reports (RLS)

CREATE TABLE IF NOT EXISTS review_replies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id uuid NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE review_replies ENABLE ROW LEVEL SECURITY;
CREATE POLICY review_replies_select_own ON review_replies FOR SELECT USING (auth.uid() = user_id OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');
CREATE POLICY review_replies_insert_own ON review_replies FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY review_replies_update_own ON review_replies FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY review_replies_delete_own ON review_replies FOR DELETE USING (auth.uid() = user_id OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

CREATE TABLE IF NOT EXISTS review_reactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id uuid NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reaction text NOT NULL CHECK (reaction IN ('helpful','thanks','like')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(review_id, user_id, reaction)
);
ALTER TABLE review_reactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY review_reactions_select_all ON review_reactions FOR SELECT USING (true);
CREATE POLICY review_reactions_insert_own ON review_reactions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY review_reactions_delete_own ON review_reactions FOR DELETE USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS review_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id uuid NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  reported_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reason text NOT NULL CHECK (length(reason) >= 5),
  created_at timestamptz NOT NULL DEFAULT now(),
  resolved boolean NOT NULL DEFAULT false
);
ALTER TABLE review_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY review_reports_select_admin ON review_reports FOR SELECT USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');
CREATE POLICY review_reports_insert_own ON review_reports FOR INSERT WITH CHECK (auth.uid() = reported_by);
CREATE POLICY review_reports_delete_admin ON review_reports FOR DELETE USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Reviews RLS already created Phase 04; extend with average/rating access
CREATE INDEX IF NOT EXISTS idx_reviews_file ON reviews(file_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user ON reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_replies_review ON review_replies(review_id);
