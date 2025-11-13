# 🚀 SplitMate MVP Blueprint
## Budget-Optimized Development Plan | $250 Budget | 6 Weeks

**Start Date:** November 13, 2024
**Target Launch:** December 25, 2024
**Development Approach:** MVP-First, Cross-Platform (iOS + Android)
**Budget Allocation:** $250 total

---

# 📋 TABLE OF CONTENTS

1. [MVP Scope](#mvp-scope)
2. [Budget Breakdown](#budget-breakdown)
3. [Supabase Setup Guide](#supabase-setup)
4. [Tech Stack](#tech-stack)
5. [Database Schema](#database-schema)
6. [Development Phases](#development-phases)
7. [Analytics & Monitoring](#analytics)
8. [Testing Strategy](#testing-strategy)
9. [Launch Checklist](#launch-checklist)

---

# 🎯 MVP SCOPE {#mvp-scope}

## ✅ Features Included in MVP

### Authentication & Onboarding
- ✅ 3-slide onboarding carousel
- ✅ Email + Password authentication
- ✅ Google Sign-In (OAuth)
- ✅ Password reset flow
- ✅ User profile management
- ✅ Avatar upload

### Group Management
- ✅ Create groups
- ✅ Join groups via invite code
- ✅ List all user groups
- ✅ Group detail view (3 tabs: Expenses, Balances, Members)
- ✅ Invite members (code + link)
- ✅ Group settings
- ✅ Leave group
- ✅ Archive group (admin only)

### Expense Management
- ✅ Add expense (with all details)
- ✅ **Equal split** (divide evenly among members)
- ✅ **Percentage split** (custom percentages)
- ✅ **Custom split** (specific amounts per person)
- ✅ Receipt photo upload
- ✅ 10 default categories (Rent, Groceries, Utilities, etc.)
- ✅ Custom categories (per group)
- ✅ Edit expense (creator or admin)
- ✅ Delete expense (soft delete)
- ✅ Expense detail view
- ✅ Filter expenses (by date, category, status)

### Settlements & Balances
- ✅ Real-time balance calculation
- ✅ Settlement suggestions (optimized "who pays who")
- ✅ Mark expense as paid
- ✅ Settlement history
- ✅ Balance summary per group
- ✅ Balance summary across all groups

### Social Features
- ✅ Comment on expenses
- ✅ Activity feed (group activity log)
- ✅ Real-time updates (Supabase Realtime)

### Notifications
- ✅ Push notifications (Expo Notifications)
- ✅ In-app notification center
- ✅ Notification preferences

### Recurring Expenses (Basic)
- ✅ Mark expense as recurring
- ✅ Set frequency (weekly, monthly, etc.)
- ✅ Auto-create next occurrence (cron job)
- ✅ View recurring expense history

### Analytics & Monitoring
- ✅ **PostHog analytics** (user behavior, feature usage)
- ✅ **PostHog feature flags** (gradual rollout)
- ✅ Error tracking
- ✅ Performance monitoring

---

## ❌ Features DEFERRED to v1.1+ (Post-Launch)

- ⏳ OCR receipt scanning (AI-powered)
- ⏳ Offline mode (full sync with conflict resolution)
- ⏳ Export reports (PDF/CSV)
- ⏳ Expense analytics & charts
- ⏳ Group chat
- ⏳ Multiple currencies with real-time conversion
- ⏳ Dark mode
- ⏳ Home screen widgets (iOS/Android)
- ⏳ Payment integration (Venmo, PayPal, Cash App)
- ⏳ Bank account linking
- ⏳ Budget tracking
- ⏳ Expense predictions (AI/ML)
- ⏳ Split by item (itemized receipts)
- ⏳ Geolocation tagging
- ⏳ Voice input for expenses

---

# 💰 BUDGET BREAKDOWN {#budget-breakdown}

## Total Budget: $250

### Fixed Costs (Already Paid ✅)
- ✅ **Apple Developer Program**: $99/year (You have this)
- ✅ **Google Play Console**: $25 one-time (You have this)

### Free Tier Services (MVP)
- ✅ **Supabase**: Free tier
  - 500 MB database
  - 1 GB file storage
  - 2 GB bandwidth/month
  - 50,000 monthly active users
  - Plenty for MVP!

- ✅ **PostHog**: Free tier
  - 1 million events/month
  - Unlimited feature flags
  - Session recordings
  - More than enough for MVP!

- ✅ **Expo**: Free tier
  - Unlimited development builds
  - EAS Build: 30 builds/month free
  - EAS Submit: Free submissions

### Remaining Budget: $250 (for development buffer)
- Testing devices (if needed)
- Potential paid assets (icons, images)
- Emergency services if free tiers exceeded
- Buffer for unexpected costs

**Result:** MVP can be built entirely on free tiers! 🎉

---

# 🗄️ SUPABASE SETUP GUIDE {#supabase-setup}

## Step 1: Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click **"Start your project"**
3. Sign up with GitHub (recommended) or email
4. Verify your email

## Step 2: Create New Project

1. Click **"New Project"**
2. **Choose organization**: Create new (or use existing)
3. **Project settings**:
   - **Name**: `splitmate-prod` (or `splitmate-mvp`)
   - **Database Password**: Generate a strong password (save it securely!)
   - **Region**: Choose closest to your target users
     - US East (N. Virginia) - for US users
     - EU West (Ireland) - for EU users
     - Southeast Asia (Singapore) - for Asian users
   - **Pricing Plan**: Free
4. Click **"Create new project"**
5. Wait 2-3 minutes for project setup

## Step 3: Get API Credentials

1. In your project dashboard, go to **Settings** (⚙️ icon) → **API**
2. Copy and save these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGc...` (long string)
   - **service_role key**: `eyJhbGc...` (KEEP THIS SECRET!)

## Step 4: Enable Authentication Providers

### Email Authentication (Enabled by Default)
1. Go to **Authentication** → **Providers**
2. **Email** should be enabled
3. Configure settings:
   - ✅ Enable email confirmations (recommended for production)
   - ✅ Enable email change confirmations
   - ❌ Disable for MVP to speed up testing
   - ✅ Secure password requirements

### Google OAuth Setup
1. Go to **Authentication** → **Providers**
2. Click **Google**
3. Follow the setup guide:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create new project: "SplitMate"
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URIs:
     ```
     https://xxxxx.supabase.co/auth/v1/callback
     ```
   - Copy Client ID and Client Secret
   - Paste into Supabase Google provider settings
4. Click **Save**

## Step 5: Create Database Schema

### Option A: Using SQL Editor (Recommended)

1. Go to **SQL Editor** in Supabase dashboard
2. Click **"New Query"**
3. Copy the SQL schema from the sections below
4. Run each section separately to avoid timeouts
5. Verify tables are created in **Table Editor**

### Option B: Using Supabase Studio (GUI)

1. Go to **Table Editor**
2. Create tables manually (slower but more visual)

---

## 📊 Database Schema SQL

### Step 5.1: Create Helper Functions First

```sql
-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to increment version for optimistic locking
CREATE OR REPLACE FUNCTION increment_version()
RETURNS TRIGGER AS $$
BEGIN
  NEW.version = OLD.version + 1;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to generate random invite code
CREATE OR REPLACE FUNCTION generate_invite_code()
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result TEXT := '';
  i INTEGER;
BEGIN
  FOR i IN 1..6 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::integer, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Function to set invite code on group insert
CREATE OR REPLACE FUNCTION generate_and_set_invite_code()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.invite_code IS NULL THEN
    NEW.invite_code := generate_invite_code();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

**Run this first, then verify functions exist in Database → Functions**

---

### Step 5.2: Create Core Tables

```sql
-- ========================================
-- 1. PROFILES TABLE
-- ========================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL CHECK (LENGTH(full_name) >= 2 AND LENGTH(full_name) <= 100),
  avatar_url TEXT CHECK (avatar_url ~ '^https?://.*'),
  phone_number TEXT CHECK (phone_number ~ '^\+?[1-9]\d{1,14}$'),
  currency TEXT DEFAULT 'USD' CHECK (currency IN ('USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD')),
  notification_enabled BOOLEAN DEFAULT TRUE,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  last_active_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  version INTEGER DEFAULT 1 NOT NULL
);

CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_last_active ON profiles(last_active_at);

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER increment_profiles_version
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION increment_version();

-- ========================================
-- 2. GROUPS TABLE
-- ========================================
CREATE TABLE groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (LENGTH(name) >= 2 AND LENGTH(name) <= 100),
  description TEXT CHECK (description IS NULL OR LENGTH(description) <= 500),
  avatar_url TEXT CHECK (avatar_url IS NULL OR avatar_url ~ '^https?://.*'),
  invite_code TEXT UNIQUE NOT NULL CHECK (LENGTH(invite_code) = 6),
  invite_link_enabled BOOLEAN DEFAULT TRUE,
  max_members INTEGER DEFAULT 50 CHECK (max_members BETWEEN 2 AND 100),
  default_currency TEXT DEFAULT 'USD' CHECK (default_currency IN ('USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD')),
  require_approval BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT TRUE,
  archived_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  version INTEGER DEFAULT 1 NOT NULL,
  CONSTRAINT valid_archived_state CHECK (
    (is_active = TRUE AND archived_at IS NULL) OR
    (is_active = FALSE AND archived_at IS NOT NULL)
  )
);

CREATE INDEX idx_groups_invite_code ON groups(invite_code);
CREATE INDEX idx_groups_created_by ON groups(created_by);
CREATE INDEX idx_groups_active ON groups(is_active) WHERE is_active = TRUE;

CREATE TRIGGER update_groups_updated_at
  BEFORE UPDATE ON groups
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER increment_groups_version
  BEFORE UPDATE ON groups
  FOR EACH ROW
  EXECUTE FUNCTION increment_version();

CREATE TRIGGER set_invite_code_on_insert
  BEFORE INSERT ON groups
  FOR EACH ROW
  WHEN (NEW.invite_code IS NULL)
  EXECUTE FUNCTION generate_and_set_invite_code();

-- ========================================
-- 3. GROUP_MEMBERS TABLE
-- ========================================
CREATE TABLE group_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  can_add_expense BOOLEAN DEFAULT TRUE,
  can_edit_expense BOOLEAN DEFAULT FALSE,
  can_delete_expense BOOLEAN DEFAULT FALSE,
  can_invite_members BOOLEAN DEFAULT TRUE,
  can_remove_members BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'inactive')),
  invited_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  joined_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  left_at TIMESTAMPTZ,
  last_viewed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(group_id, user_id),
  CONSTRAINT valid_left_state CHECK (
    (status = 'active' AND left_at IS NULL) OR
    (status = 'inactive' AND left_at IS NOT NULL)
  )
);

CREATE INDEX idx_group_members_user ON group_members(user_id);
CREATE INDEX idx_group_members_group ON group_members(group_id);
CREATE INDEX idx_group_members_role ON group_members(group_id, role);
CREATE INDEX idx_group_members_status ON group_members(status) WHERE status = 'active';

-- ========================================
-- 4. CATEGORIES TABLE
-- ========================================
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (LENGTH(name) >= 2 AND LENGTH(name) <= 50),
  icon TEXT NOT NULL CHECK (LENGTH(icon) BETWEEN 1 AND 10),
  color TEXT NOT NULL CHECK (color ~ '^#[0-9A-Fa-f]{6}$'),
  is_default BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(name, group_id),
  CONSTRAINT valid_category_scope CHECK (
    (is_default = TRUE AND created_by IS NULL AND group_id IS NULL) OR
    (is_default = FALSE)
  )
);

CREATE INDEX idx_categories_group ON categories(group_id);
CREATE INDEX idx_categories_default ON categories(is_default) WHERE is_default = TRUE;
CREATE INDEX idx_categories_active ON categories(is_active) WHERE is_active = TRUE;

-- Seed default categories
INSERT INTO categories (name, icon, color, is_default) VALUES
  ('Rent', '🏠', '#3B82F6', true),
  ('Groceries', '🛒', '#10B981', true),
  ('Utilities', '⚡', '#F59E0B', true),
  ('Internet', '🌐', '#8B5CF6', true),
  ('Cleaning', '🧹', '#EC4899', true),
  ('Entertainment', '🎬', '#EF4444', true),
  ('Transportation', '🚗', '#06B6D4', true),
  ('Food & Dining', '🍕', '#F97316', true),
  ('Healthcare', '🏥', '#14B8A6', true),
  ('Other', '📝', '#6B7280', true);
```

**Run this, then verify tables in Table Editor**

---

### Step 5.3: Create Expense Tables

```sql
-- ========================================
-- 5. EXPENSES TABLE
-- ========================================
CREATE TABLE expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  paid_by UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL CHECK (LENGTH(title) >= 2 AND LENGTH(title) <= 200),
  description TEXT CHECK (description IS NULL OR LENGTH(description) <= 1000),
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0 AND amount <= 999999.99),
  currency TEXT NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD')),
  expense_date DATE NOT NULL DEFAULT CURRENT_DATE CHECK (expense_date >= '2020-01-01' AND expense_date <= CURRENT_DATE + INTERVAL '1 year'),
  receipt_url TEXT CHECK (receipt_url IS NULL OR receipt_url ~ '^https?://.*'),
  receipt_thumbnail_url TEXT CHECK (receipt_thumbnail_url IS NULL OR receipt_thumbnail_url ~ '^https?://.*'),
  split_type TEXT NOT NULL CHECK (split_type IN ('equal', 'percentage', 'custom')),
  split_metadata JSONB,
  is_recurring BOOLEAN DEFAULT FALSE,
  recurring_frequency TEXT CHECK (recurring_frequency IS NULL OR recurring_frequency IN ('weekly', 'biweekly', 'monthly', 'yearly')),
  recurring_day INTEGER CHECK (recurring_day IS NULL OR (recurring_day BETWEEN 1 AND 31)),
  recurring_end_date DATE CHECK (recurring_end_date IS NULL OR recurring_end_date > expense_date),
  next_occurrence_date DATE,
  parent_recurring_id UUID REFERENCES expenses(id) ON DELETE SET NULL,
  is_settled BOOLEAN DEFAULT FALSE,
  is_deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMPTZ,
  deleted_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  version INTEGER DEFAULT 1 NOT NULL,
  CONSTRAINT valid_recurring_config CHECK (
    (is_recurring = FALSE AND recurring_frequency IS NULL) OR
    (is_recurring = TRUE AND recurring_frequency IS NOT NULL)
  ),
  CONSTRAINT valid_deleted_state CHECK (
    (is_deleted = FALSE AND deleted_at IS NULL) OR
    (is_deleted = TRUE AND deleted_at IS NOT NULL)
  ),
  CONSTRAINT valid_split_metadata CHECK (
    (split_type = 'equal' AND split_metadata IS NULL) OR
    (split_type IN ('percentage', 'custom') AND split_metadata IS NOT NULL)
  )
);

CREATE INDEX idx_expenses_group ON expenses(group_id) WHERE is_deleted = FALSE;
CREATE INDEX idx_expenses_paid_by ON expenses(paid_by);
CREATE INDEX idx_expenses_category ON expenses(category_id);
CREATE INDEX idx_expenses_date ON expenses(expense_date DESC);
CREATE INDEX idx_expenses_recurring ON expenses(is_recurring, next_occurrence_date) WHERE is_recurring = TRUE;
CREATE INDEX idx_expenses_active ON expenses(group_id, expense_date DESC) WHERE is_deleted = FALSE;

CREATE TRIGGER update_expenses_updated_at
  BEFORE UPDATE ON expenses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER increment_expenses_version
  BEFORE UPDATE ON expenses
  FOR EACH ROW
  EXECUTE FUNCTION increment_version();

-- ========================================
-- 6. EXPENSE_SPLITS TABLE
-- ========================================
CREATE TABLE expense_splits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expense_id UUID NOT NULL REFERENCES expenses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount NUMERIC(12, 2) NOT NULL CHECK (amount >= 0),
  percentage NUMERIC(5, 2) CHECK (percentage IS NULL OR (percentage > 0 AND percentage <= 100)),
  is_paid BOOLEAN DEFAULT FALSE,
  paid_at TIMESTAMPTZ,
  paid_to UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(expense_id, user_id),
  CONSTRAINT valid_paid_state CHECK (
    (is_paid = FALSE AND paid_at IS NULL) OR
    (is_paid = TRUE AND paid_at IS NOT NULL)
  )
);

CREATE INDEX idx_expense_splits_expense ON expense_splits(expense_id);
CREATE INDEX idx_expense_splits_user ON expense_splits(user_id);
CREATE INDEX idx_expense_splits_unpaid ON expense_splits(is_paid) WHERE is_paid = FALSE;

-- ========================================
-- 7. EXPENSE_COMMENTS TABLE
-- ========================================
CREATE TABLE expense_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expense_id UUID NOT NULL REFERENCES expenses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  comment TEXT NOT NULL CHECK (LENGTH(comment) >= 1 AND LENGTH(comment) <= 2000),
  is_deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_expense_comments_expense ON expense_comments(expense_id) WHERE is_deleted = FALSE;
CREATE INDEX idx_expense_comments_user ON expense_comments(user_id);

CREATE TRIGGER update_expense_comments_updated_at
  BEFORE UPDATE ON expense_comments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ========================================
-- 8. SETTLEMENTS TABLE
-- ========================================
CREATE TABLE settlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  from_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  to_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  currency TEXT NOT NULL DEFAULT 'USD',
  settled_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  note TEXT CHECK (note IS NULL OR LENGTH(note) <= 500),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  CONSTRAINT different_users CHECK (from_user_id != to_user_id)
);

CREATE INDEX idx_settlements_group ON settlements(group_id);
CREATE INDEX idx_settlements_from_user ON settlements(from_user_id);
CREATE INDEX idx_settlements_to_user ON settlements(to_user_id);
CREATE INDEX idx_settlements_date ON settlements(settled_at DESC);

-- ========================================
-- 9. ACTIVITY_LOG TABLE
-- ========================================
CREATE TABLE activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL CHECK (action_type IN (
    'expense_created', 'expense_updated', 'expense_deleted',
    'expense_paid', 'settlement_created', 'member_joined',
    'member_left', 'comment_added', 'group_created'
  )),
  entity_type TEXT NOT NULL CHECK (entity_type IN ('expense', 'settlement', 'comment', 'member', 'group')),
  entity_id UUID NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_activity_log_group ON activity_log(group_id, created_at DESC);
CREATE INDEX idx_activity_log_user ON activity_log(user_id);
CREATE INDEX idx_activity_log_entity ON activity_log(entity_type, entity_id);

-- ========================================
-- 10. NOTIFICATIONS TABLE
-- ========================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('expense', 'settlement', 'comment', 'member', 'system')),
  related_entity_type TEXT CHECK (related_entity_type IN ('expense', 'settlement', 'comment', 'group')),
  related_entity_id UUID,
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_notifications_user ON notifications(user_id, is_read, created_at DESC);
CREATE INDEX idx_notifications_unread ON notifications(user_id) WHERE is_read = FALSE;
```

**Run this, then verify all tables exist**

---

### Step 5.4: Enable Row Level Security (RLS)

```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE expense_splits ENABLE ROW LEVEL SECURITY;
ALTER TABLE expense_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE settlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- ========================================
-- PROFILES POLICIES
-- ========================================
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can view profiles of group members"
  ON profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM group_members gm1
      WHERE gm1.user_id = auth.uid()
        AND gm1.status = 'active'
        AND EXISTS (
          SELECT 1 FROM group_members gm2
          WHERE gm2.group_id = gm1.group_id
            AND gm2.user_id = profiles.id
            AND gm2.status = 'active'
        )
    )
  );

-- ========================================
-- GROUPS POLICIES
-- ========================================
CREATE POLICY "Users can view their groups"
  ON groups FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = groups.id
        AND group_members.user_id = auth.uid()
        AND group_members.status = 'active'
    )
  );

CREATE POLICY "Users can create groups"
  ON groups FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Group admins can update groups"
  ON groups FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = groups.id
        AND group_members.user_id = auth.uid()
        AND group_members.role = 'admin'
        AND group_members.status = 'active'
    )
  );

-- ========================================
-- GROUP_MEMBERS POLICIES
-- ========================================
CREATE POLICY "Users can view members of their groups"
  ON group_members FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM group_members gm
      WHERE gm.group_id = group_members.group_id
        AND gm.user_id = auth.uid()
        AND gm.status = 'active'
    )
  );

CREATE POLICY "Users can join groups"
  ON group_members FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave groups"
  ON group_members FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage members"
  ON group_members FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM group_members gm
      WHERE gm.group_id = group_members.group_id
        AND gm.user_id = auth.uid()
        AND gm.role = 'admin'
        AND gm.status = 'active'
    )
  );

-- ========================================
-- EXPENSES POLICIES
-- ========================================
CREATE POLICY "Group members can view expenses"
  ON expenses FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = expenses.group_id
        AND group_members.user_id = auth.uid()
        AND group_members.status = 'active'
    )
  );

CREATE POLICY "Group members can create expenses"
  ON expenses FOR INSERT
  WITH CHECK (
    auth.uid() = paid_by AND
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = expenses.group_id
        AND group_members.user_id = auth.uid()
        AND group_members.can_add_expense = TRUE
        AND group_members.status = 'active'
    )
  );

CREATE POLICY "Creators or admins can update expenses"
  ON expenses FOR UPDATE
  USING (
    (auth.uid() = paid_by AND is_deleted = FALSE) OR
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = expenses.group_id
        AND group_members.user_id = auth.uid()
        AND group_members.role = 'admin'
        AND group_members.status = 'active'
    )
  );

-- ========================================
-- OTHER TABLE POLICIES (Similar pattern)
-- ========================================
CREATE POLICY "Group members can view splits"
  ON expense_splits FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM expenses e
      JOIN group_members gm ON gm.group_id = e.group_id
      WHERE e.id = expense_splits.expense_id
        AND gm.user_id = auth.uid()
        AND gm.status = 'active'
    )
  );

CREATE POLICY "Users can view their notifications"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their notifications"
  ON notifications FOR UPDATE
  USING (auth.uid() = user_id);
```

**Run this to enable security**

---

## Step 6: Configure Storage for Receipts & Avatars

1. Go to **Storage** in Supabase dashboard
2. Click **"Create Bucket"**
3. Create two buckets:

### Bucket 1: `avatars`
- **Name**: `avatars`
- **Public**: ✅ Yes (public bucket)
- **File size limit**: 2 MB
- **Allowed MIME types**: `image/jpeg`, `image/png`, `image/webp`

### Bucket 2: `receipts`
- **Name**: `receipts`
- **Public**: ✅ Yes (public bucket)
- **File size limit**: 10 MB
- **Allowed MIME types**: `image/jpeg`, `image/png`, `image/webp`, `application/pdf`

4. Set storage policies:

```sql
-- Avatars bucket policies
CREATE POLICY "Users can upload their own avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'avatars' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Anyone can view avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can update their own avatar"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'avatars' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Receipts bucket policies
CREATE POLICY "Group members can upload receipts"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'receipts');

CREATE POLICY "Group members can view receipts"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'receipts');
```

---

## Step 7: Enable Realtime

1. Go to **Database** → **Replication**
2. Enable replication for these tables:
   - ✅ `expenses`
   - ✅ `expense_splits`
   - ✅ `expense_comments`
   - ✅ `activity_log`
   - ✅ `notifications`
3. Click **Save**

---

## Step 8: Test Database Connection

1. Go to **SQL Editor**
2. Run this test query:

```sql
SELECT
  (SELECT COUNT(*) FROM profiles) as profiles_count,
  (SELECT COUNT(*) FROM groups) as groups_count,
  (SELECT COUNT(*) FROM categories) as categories_count;
```

**Expected result**: `0, 0, 10` (10 default categories)

---

## ✅ Supabase Setup Complete!

You should now have:
- ✅ Supabase project created
- ✅ Database schema deployed
- ✅ Row Level Security enabled
- ✅ Storage buckets created
- ✅ Authentication providers configured
- ✅ Realtime enabled
- ✅ API credentials saved

**Next:** Save your credentials in a `.env` file (we'll create this when setting up the React Native project)

---

# 🔧 TECH STACK {#tech-stack}

## Frontend
- **Framework**: Expo SDK 51+ (managed workflow)
- **Language**: React Native + TypeScript (strict mode)
- **Navigation**: Expo Router (file-based routing)
- **Styling**: NativeWind v4 (Tailwind CSS for React Native)
- **State Management**: Zustand (lightweight, simple)
- **Server State**: React Query v5 (caching, optimistic updates)
- **Forms**: React Hook Form + Zod (validation)
- **Date Utils**: date-fns

## Backend & Services
- **Database**: Supabase PostgreSQL 15+
- **Authentication**: Supabase Auth (Email, Google OAuth)
- **File Storage**: Supabase Storage
- **Real-time**: Supabase Realtime (WebSockets)
- **Serverless**: Supabase Edge Functions (Deno)

## Analytics & Monitoring
- **Analytics**: PostHog (events, funnels, retention)
- **Feature Flags**: PostHog Feature Flags
- **Session Replay**: PostHog Session Recordings
- **Error Tracking**: PostHog (built-in)

## Notifications
- **Push Notifications**: Expo Notifications
- **Local Notifications**: Expo Notifications (reminders)

## Key Dependencies

```json
{
  "dependencies": {
    "expo": "^51.0.0",
    "expo-router": "^3.5.0",
    "react-native": "0.74.0",
    "typescript": "^5.3.0",

    "nativewind": "^4.0.0",
    "tailwindcss": "^3.4.0",

    "@supabase/supabase-js": "^2.39.0",
    "@tanstack/react-query": "^5.0.0",
    "zustand": "^4.5.0",

    "react-hook-form": "^7.50.0",
    "zod": "^3.22.0",

    "expo-image-picker": "^15.0.0",
    "expo-image-manipulator": "^12.0.0",
    "expo-notifications": "^0.28.0",
    "expo-constants": "^16.0.0",
    "expo-secure-store": "^13.0.0",

    "posthog-react-native": "^3.0.0",
    "date-fns": "^3.0.0",
    "react-native-reanimated": "^3.8.0",
    "react-native-gesture-handler": "^2.16.0"
  }
}
```

---

# 📊 DATABASE SCHEMA {#database-schema}

## Schema Overview

The database follows these principles:
1. **Referential Integrity**: All foreign keys with CASCADE/SET NULL
2. **Data Validation**: CHECK constraints on all fields
3. **Audit Trail**: `created_at`, `updated_at` on all tables
4. **Soft Deletes**: Archive instead of hard delete
5. **Atomic Operations**: Database functions for complex ops
6. **Optimistic Locking**: Version fields to prevent conflicts
7. **Row Level Security**: Every table has RLS policies

## Core Tables

### 1. `profiles` (User Profiles)
- User account information
- Preferences (currency, notifications)
- Avatar URL
- Onboarding status
- Last active timestamp

### 2. `groups` (Roommate/Friend Groups)
- Group name, description, avatar
- Invite code (6 characters, unique)
- Max members limit
- Default currency
- Created by (admin)
- Active/archived status

### 3. `group_members` (Group Membership)
- Links users to groups
- Role: admin or member
- Permissions (can_add_expense, can_invite_members, etc.)
- Status: active, pending, inactive
- Joined/left timestamps

### 4. `categories` (Expense Categories)
- 10 default categories (Rent, Groceries, etc.)
- Custom categories per group
- Icon (emoji) and color
- Active/inactive status

### 5. `expenses` (Expense Records)
- Title, description, amount
- Paid by (user)
- Category, date, currency
- Receipt photo URL
- Split type: equal, percentage, custom
- Split metadata (JSON for percentages/custom amounts)
- Recurring configuration
- Settled status
- Soft delete (is_deleted flag)

### 6. `expense_splits` (Who Owes What)
- Links expenses to users
- Amount owed per user
- Percentage (if percentage split)
- Paid status (is_paid, paid_at)
- Paid to (creditor)

### 7. `expense_comments` (Comments)
- Comment text
- User who commented
- Timestamps
- Soft delete

### 8. `settlements` (Payment History)
- From user → To user
- Amount settled
- Date settled
- Optional note

### 9. `activity_log` (Activity Feed)
- Action type (expense_created, member_joined, etc.)
- Entity type and ID
- Metadata (JSON)
- Timestamp

### 10. `notifications` (Notifications)
- Title, body
- Type (expense, settlement, comment, etc.)
- Related entity (expense, group, etc.)
- Read status
- Timestamp

**See Supabase Setup section above for full SQL schema**

---

# 📅 DEVELOPMENT PHASES {#development-phases}

## 6-Week Development Plan

### **Week 1: Nov 13-19 (Foundation & Auth)**

#### Days 1-2: Project Setup
- ✅ Initialize Expo project with TypeScript
- ✅ Install all dependencies
- ✅ Configure Supabase connection
- ✅ Setup folder structure (Expo Router)
- ✅ Configure NativeWind (Tailwind)
- ✅ Setup environment variables
- ✅ Create reusable UI components (Button, Input, Card)

#### Days 3-4: Onboarding & Authentication
- ✅ Onboarding slides (3 screens)
- ✅ Email/Google sign-in screen
- ✅ Password screen (existing users)
- ✅ Sign-up screen (new users)
- ✅ Forgot password flow
- ✅ Supabase Auth integration
- ✅ Secure token storage (SecureStore)

#### Days 5-7: User Profile
- ✅ Profile screen
- ✅ Edit profile form
- ✅ Avatar upload (Supabase Storage)
- ✅ Image picker & compression
- ✅ Profile settings (currency, notifications)

**Deliverable:** Working authentication + profile management

---

### **Week 2: Nov 20-26 (Groups Foundation)**

#### Days 1-2: Groups Core
- ✅ Home screen (groups list)
- ✅ Create group modal
- ✅ Join group screen (invite code entry)
- ✅ Group card component
- ✅ Empty state (no groups)
- ✅ API: Create group, fetch groups, join group

#### Days 3-4: Group Details
- ✅ Group detail screen (3 tabs layout)
- ✅ Expenses tab (list of expenses)
- ✅ Balances tab (settlement summary)
- ✅ Members tab (list of members)
- ✅ Tab navigation component
- ✅ Group avatar display

#### Days 5-7: Group Management
- ✅ Invite members screen
- ✅ Invite code sharing (link + QR code)
- ✅ Group settings screen
- ✅ Edit group (name, description, avatar)
- ✅ Member permissions management
- ✅ Leave group flow
- ✅ Archive group (admin only)

**Deliverable:** Full group management system

---

### **Week 3: Nov 27 - Dec 3 (Expenses Core)**

#### Days 1-2: Add Expense (Basic)
- ✅ Add expense screen
- ✅ Title, amount, category inputs
- ✅ Category picker (emoji grid)
- ✅ Date picker
- ✅ Receipt photo picker
- ✅ Equal split configuration
- ✅ API: Create expense, upload receipt

#### Days 3-4: Split Types
- ✅ Split configuration modal
- ✅ Three tabs: Equal, Percentage, Custom
- ✅ Equal split: Select members
- ✅ Percentage split: Slider/input per member
- ✅ Custom split: Amount input per member
- ✅ Real-time validation (total = 100% or expense amount)
- ✅ Live preview of splits

#### Days 5-7: Expense Detail & Management
- ✅ Expense detail screen
- ✅ View all expense details
- ✅ View receipt (fullscreen modal)
- ✅ Edit expense (creator or admin)
- ✅ Delete expense (soft delete)
- ✅ Mark as paid (individual splits)
- ✅ Expense list filtering (date, category, status)

**Deliverable:** Complete expense management

---

### **Week 4: Dec 4-10 (Settlements & Social)**

#### Days 1-3: Settlements & Balances
- ✅ Calculate balances (database function)
- ✅ Simplified settlements algorithm
- ✅ Settlement suggestions (who pays who)
- ✅ Balances tab (group detail)
- ✅ Settlements screen (app-wide)
- ✅ Mark settlement as paid
- ✅ Settlement history
- ✅ Balance summary cards

#### Days 4-5: Comments & Activity
- ✅ Add comment to expense
- ✅ Comment list (expense detail)
- ✅ Real-time comment updates
- ✅ Activity feed screen
- ✅ Activity log (expense created, member joined, etc.)
- ✅ Activity filtering
- ✅ Real-time activity updates

#### Days 6-7: Real-time Updates
- ✅ Supabase Realtime setup
- ✅ Subscribe to expense changes
- ✅ Subscribe to comment changes
- ✅ Subscribe to activity log
- ✅ Subscribe to notifications
- ✅ Optimistic updates (React Query)
- ✅ Conflict resolution

**Deliverable:** Settlements + real-time collaboration

---

### **Week 5: Dec 11-17 (Advanced Features)**

#### Days 1-3: Recurring Expenses
- ✅ Mark expense as recurring
- ✅ Recurring frequency selector (weekly, monthly, etc.)
- ✅ Recurring day picker
- ✅ End date picker
- ✅ Database function: Calculate next occurrence
- ✅ Supabase Edge Function: Auto-create recurring expenses
- ✅ Cron job setup (Supabase)
- ✅ Recurring expense management

#### Days 4-5: Push Notifications
- ✅ Expo Notifications setup
- ✅ Request notification permissions
- ✅ Store push tokens (database)
- ✅ Send notifications (Supabase Edge Function)
- ✅ Notification types:
  - New expense added
  - Payment marked as paid
  - New comment on your expense
  - Member joined group
  - Recurring expense created
- ✅ In-app notification center
- ✅ Notification preferences

#### Days 6-7: Analytics & Error Handling
- ✅ PostHog setup
- ✅ Track key events:
  - User signup
  - Group created
  - Expense added
  - Settlement marked paid
  - Invite sent
- ✅ Feature flags (PostHog)
- ✅ Session recordings
- ✅ Error boundaries (React)
- ✅ Error tracking (PostHog)
- ✅ Comprehensive error handling
- ✅ Loading states

**Deliverable:** Recurring expenses + notifications + analytics

---

### **Week 6: Dec 18-24 (Polish & Launch)**

#### Days 1-2: Error Handling & Edge Cases
- ✅ Network error handling
- ✅ Offline detection
- ✅ Retry mechanisms
- ✅ Form validation messages
- ✅ Empty states (all screens)
- ✅ Loading skeletons
- ✅ Error toasts/modals
- ✅ Success animations

#### Days 3-4: Testing & Bug Fixes
- ✅ End-to-end testing (manual)
- ✅ Test all user flows:
  - Onboarding → Create group → Add expense → Settle up
  - Join group → View expenses → Comment → Mark paid
  - Recurring expenses → Notifications
- ✅ Test on real devices (iOS + Android)
- ✅ Test edge cases:
  - No internet
  - Large groups (50 members)
  - Large expenses ($999,999)
  - Many expenses (1000+)
- ✅ Fix all critical bugs
- ✅ Performance optimization

#### Days 5-6: Build & Deploy
- ✅ App icon design
- ✅ Splash screen design
- ✅ App store screenshots (5 per platform)
- ✅ App store descriptions (copy from metadata file)
- ✅ Build iOS app (EAS Build)
- ✅ Build Android app (EAS Build)
- ✅ Submit to TestFlight (iOS)
- ✅ Submit to Play Console Internal Testing (Android)
- ✅ Beta test with 5-10 users
- ✅ Fix critical bugs from beta
- ✅ Final polish

#### Dec 25: 🎉 LAUNCH
- ✅ Submit to App Store (iOS)
- ✅ Submit to Play Store (Android)
- ✅ Monitor analytics (PostHog)
- ✅ Monitor errors
- ✅ Respond to reviews

**Deliverable:** Published app on both stores!

---

## Testing Milestones

### End of Week 1
- ✅ Can sign up, sign in, edit profile
- ✅ Avatar upload works
- ✅ Tokens stored securely

### End of Week 2
- ✅ Can create group, join group, invite members
- ✅ Can view group details (3 tabs)
- ✅ Can leave/archive group

### End of Week 3
- ✅ Can add expense with all split types
- ✅ Can upload receipt
- ✅ Can edit/delete expense
- ✅ Can filter expenses

### End of Week 4
- ✅ Balance calculations accurate
- ✅ Settlement suggestions work
- ✅ Can mark as paid
- ✅ Comments + activity feed work
- ✅ Real-time updates work

### End of Week 5
- ✅ Recurring expenses auto-create
- ✅ Push notifications send correctly
- ✅ Analytics tracking works

### End of Week 6
- ✅ All features tested end-to-end
- ✅ App builds successfully
- ✅ Beta testing complete
- ✅ Ready for launch

---

# 📊 ANALYTICS & MONITORING {#analytics}

## PostHog Setup

### Step 1: Create PostHog Account

1. Go to [https://posthog.com](https://posthog.com)
2. Click **"Get started - free"**
3. Sign up with email or GitHub
4. Choose **Cloud** hosting (free tier)
5. Create project: "SplitMate"

### Step 2: Get API Keys

1. Go to **Project Settings**
2. Copy **Project API Key**
3. Copy **Host** (usually `https://app.posthog.com` for cloud)

### Step 3: Install PostHog in App

```bash
npm install posthog-react-native
```

### Step 4: Initialize PostHog

```typescript
// lib/posthog.ts
import PostHog from 'posthog-react-native'

export const posthog = await PostHog.initAsync(
  '<your_project_api_key>',
  {
    host: 'https://app.posthog.com'
  }
)
```

## Key Events to Track

### User Events
- ✅ `user_signed_up` (method: email/google)
- ✅ `user_signed_in` (method: email/google)
- ✅ `user_completed_onboarding`
- ✅ `user_updated_profile`
- ✅ `user_uploaded_avatar`

### Group Events
- ✅ `group_created` (member_count)
- ✅ `group_joined` (via_code/via_link)
- ✅ `group_left`
- ✅ `group_archived`
- ✅ `member_invited` (method: code/link/share)

### Expense Events
- ✅ `expense_created` (split_type, amount, has_receipt)
- ✅ `expense_edited`
- ✅ `expense_deleted`
- ✅ `expense_split_configured` (split_type, member_count)
- ✅ `receipt_uploaded`
- ✅ `expense_filtered` (filter_type)

### Settlement Events
- ✅ `settlement_marked_paid` (amount)
- ✅ `balance_viewed`

### Social Events
- ✅ `comment_added`
- ✅ `activity_viewed`
- ✅ `notification_received` (type)
- ✅ `notification_tapped` (type)

### Recurring Events
- ✅ `recurring_expense_created` (frequency)
- ✅ `recurring_expense_generated` (auto)

## Feature Flags

Use PostHog feature flags to:
- ✅ Gradually roll out new features
- ✅ A/B test UI changes
- ✅ Kill switch for buggy features

Example flags:
- `enable_recurring_expenses` (gradual rollout)
- `enable_dark_mode` (v1.1 feature)
- `enable_ocr_scanning` (v1.1 feature)

## Session Recordings

PostHog can record user sessions (with privacy controls):
- ✅ Record session replays
- ✅ See exactly how users navigate
- ✅ Debug user-reported issues
- ✅ Identify UX problems

**Privacy:** Sensitive data (passwords, amounts) automatically masked

---

# 🧪 TESTING STRATEGY {#testing-strategy}

## Testing Phases

### Phase 1: Developer Testing (Week 1-5)
- Test each feature as you build
- Use Expo Go for rapid iteration
- Test on both iOS and Android simulators
- Test on at least 1 real device per platform

### Phase 2: Internal Testing (Week 6, Days 1-2)
- Build development builds (EAS Build)
- Install on multiple devices
- Test all user flows end-to-end
- Test edge cases and error scenarios
- Test offline behavior
- Test with slow network (Network Link Conditioner)

### Phase 3: Beta Testing (Week 6, Days 5-6)
- Submit to TestFlight (iOS)
- Submit to Play Console Internal Testing (Android)
- Invite 5-10 beta testers
- Provide testing checklist
- Collect feedback via Google Forms
- Fix critical bugs

### Phase 4: Pre-Launch Testing (Dec 24)
- Final smoke test
- Test on fresh devices (factory reset)
- Test new user onboarding
- Test all critical paths
- Verify analytics tracking
- Verify push notifications
- Check app store metadata

## Testing Checklist

### Authentication ✅
- [ ] Sign up with email
- [ ] Sign up with Google
- [ ] Sign in with email
- [ ] Sign in with Google
- [ ] Password reset
- [ ] Invalid credentials error
- [ ] Network error handling

### Groups ✅
- [ ] Create group
- [ ] Join group with code
- [ ] View group list
- [ ] View group details (3 tabs)
- [ ] Invite members
- [ ] Edit group
- [ ] Leave group
- [ ] Archive group (admin)

### Expenses ✅
- [ ] Add expense (equal split)
- [ ] Add expense (percentage split)
- [ ] Add expense (custom split)
- [ ] Upload receipt
- [ ] Edit expense
- [ ] Delete expense
- [ ] Filter expenses
- [ ] View expense detail
- [ ] Mark split as paid

### Settlements ✅
- [ ] View balances
- [ ] Settlement suggestions accurate
- [ ] Mark settlement as paid
- [ ] Settlement history

### Social ✅
- [ ] Add comment
- [ ] View activity feed
- [ ] Real-time updates work

### Notifications ✅
- [ ] Push notification received
- [ ] In-app notification shown
- [ ] Notification tapped (navigates correctly)
- [ ] Notification preferences work

### Edge Cases ✅
- [ ] No internet (shows error)
- [ ] Slow network (shows loading)
- [ ] Large group (50 members)
- [ ] Many expenses (100+)
- [ ] Large amounts ($999,999)
- [ ] Long names (100 characters)
- [ ] Special characters in names
- [ ] Empty states (no groups, no expenses)

### Performance ✅
- [ ] App launches in < 3 seconds
- [ ] Navigation is smooth (60 FPS)
- [ ] Images load quickly
- [ ] No memory leaks
- [ ] Battery usage reasonable

---

# 🚀 LAUNCH CHECKLIST {#launch-checklist}

## Pre-Development ✅
- [x] Review blueprint
- [x] Create Supabase project
- [x] Setup database schema
- [x] Create PostHog account
- [x] Confirm Apple Developer account
- [x] Confirm Google Play account

## Week 1 ✅
- [ ] Initialize Expo project
- [ ] Install dependencies
- [ ] Configure Supabase
- [ ] Build authentication
- [ ] Build profile screen
- [ ] Test on device

## Week 2 ✅
- [ ] Build group creation
- [ ] Build join group
- [ ] Build group details
- [ ] Build invite system
- [ ] Build group settings
- [ ] Test group flows

## Week 3 ✅
- [ ] Build add expense
- [ ] Build split configurations
- [ ] Build expense detail
- [ ] Build receipt upload
- [ ] Build expense filtering
- [ ] Test expense flows

## Week 4 ✅
- [ ] Build settlements
- [ ] Build balance calculations
- [ ] Build comments
- [ ] Build activity feed
- [ ] Setup real-time
- [ ] Test real-time updates

## Week 5 ✅
- [ ] Build recurring expenses
- [ ] Setup push notifications
- [ ] Setup PostHog analytics
- [ ] Setup feature flags
- [ ] Test notifications
- [ ] Test analytics tracking

## Week 6 ✅
- [ ] Comprehensive error handling
- [ ] All loading states
- [ ] All empty states
- [ ] End-to-end testing
- [ ] Bug fixes
- [ ] Performance optimization

## Build & Deploy ✅
- [ ] Design app icon
- [ ] Design splash screen
- [ ] Create app store screenshots (5 each)
- [ ] Write app descriptions (use metadata file)
- [ ] Build iOS app (EAS Build)
- [ ] Build Android app (EAS Build)
- [ ] Submit to TestFlight
- [ ] Submit to Play Console Internal Testing

## Beta Testing ✅
- [ ] Invite 5-10 beta testers
- [ ] Collect feedback
- [ ] Fix critical bugs
- [ ] Final build

## Launch Day (Dec 25) 🎉
- [ ] Submit to App Store (iOS)
- [ ] Submit to Play Store (Android)
- [ ] Set up support email
- [ ] Monitor analytics (PostHog)
- [ ] Monitor crash reports
- [ ] Respond to reviews
- [ ] Share on social media

## Post-Launch (Week 1)
- [ ] Monitor daily active users
- [ ] Monitor crash rate (< 1%)
- [ ] Monitor error rate
- [ ] Fix high-priority bugs
- [ ] Respond to user feedback
- [ ] Plan v1.1 features

---

# 🎯 SUCCESS METRICS

## Week 1 (After Launch)
- 🎯 **Goal**: 100 downloads
- 🎯 **Crash rate**: < 1%
- 🎯 **Retention (Day 1)**: > 50%

## Month 1
- 🎯 **Goal**: 500 users
- 🎯 **Active groups**: 100+
- 🎯 **Expenses created**: 1,000+
- 🎯 **Retention (Day 7)**: > 30%
- 🎯 **Retention (Day 30)**: > 20%

## Month 3
- 🎯 **Goal**: 2,000 users
- 🎯 **Active groups**: 500+
- 🎯 **Expenses created**: 10,000+
- 🎯 **App Store Rating**: > 4.5 ⭐

---

# 📝 NOTES

## Development Best Practices

1. **Test on real devices constantly** - Simulators lie!
2. **Commit frequently** - Small, atomic commits
3. **Use TypeScript strictly** - Catch errors early
4. **Follow the blueprint** - Don't deviate unless necessary
5. **Test edge cases** - Empty states, errors, slow network
6. **Optimize images** - Compress receipts and avatars
7. **Monitor performance** - Use React DevTools Profiler
8. **Track analytics** - Implement PostHog from day 1

## Common Pitfalls to Avoid

1. ❌ **Don't skip RLS policies** - Database will be insecure
2. ❌ **Don't forget loading states** - Users will think app is broken
3. ❌ **Don't ignore errors** - Handle every error scenario
4. ❌ **Don't test only on simulator** - Real devices behave differently
5. ❌ **Don't hardcode values** - Use environment variables
6. ❌ **Don't skip form validation** - Server-side AND client-side
7. ❌ **Don't forget empty states** - Show helpful messages

## When Things Go Wrong

### Database Issues
- Check RLS policies first
- Verify foreign keys exist
- Check trigger functions
- Review error logs in Supabase

### Authentication Issues
- Verify API keys
- Check OAuth redirect URLs
- Verify email confirmations disabled (MVP)
- Check SecureStore permissions

### Real-time Issues
- Verify replication enabled
- Check subscription filters
- Review RLS policies (they apply to realtime too)

### Build Issues
- Clear node_modules and reinstall
- Clear Expo cache: `expo start -c`
- Check EAS Build logs
- Verify all dependencies compatible

---

# 🎉 LET'S BUILD!

**Everything is ready. Let's start with Week 1, Day 1:**

1. ✅ Initialize Expo project
2. ✅ Install dependencies
3. ✅ Configure Supabase connection
4. ✅ Setup folder structure

**Ready to begin? Let's go! 🚀**

---

**Created by:** SplitMate Team
**Last Updated:** November 13, 2024
**Version:** 1.0 (MVP)
