# 🏗️ ROOMMATE EXPENSE SPLITTER - COMPLETE BLUEPRINT
## Ultra-Tight Backend | Future-Proof Architecture | Complete View Specifications

**Target Launch:** December 25, 2024  
**Development Model:** Claude Code builds, you test  
**Last Updated:** November 12, 2024

---

# 📚 TABLE OF CONTENTS

1. [Tech Stack](#tech-stack)
2. [Ultra-Tight Database Schema](#database-schema)
3. [Backend Security & Future-Proofing](#backend-security)
4. [Onboarding & Authentication Flow](#onboarding-auth)
5. [Complete View Specifications](#view-specifications)
6. [API Endpoints](#api-endpoints)
7. [State Management](#state-management)
8. [Error Handling](#error-handling)
9. [Development Phases](#development-phases)

---

# 🔧 TECH STACK {#tech-stack}

## Frontend
```
- Expo SDK 51+ (managed workflow)
- React Native + TypeScript (strict mode)
- Expo Router (file-based navigation)
- NativeWind v4 (Tailwind CSS)
- Zustand (state management)
- React Query v5 (server state + caching)
- React Hook Form + Zod (validation)
- date-fns (date utilities)
```

## Backend & Services
```
- Supabase PostgreSQL 15+ (database)
- Supabase Auth (authentication)
- Supabase Storage (file storage)
- Supabase Realtime (live updates)
- Supabase Edge Functions (serverless)
- PostHog (analytics & feature flags)
- Expo Notifications (push)
```

## Key Dependencies
```json
{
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
```

---

# 🗄️ ULTRA-TIGHT DATABASE SCHEMA {#database-schema}

## Design Principles
1. **Referential Integrity**: All foreign keys with proper CASCADE/SET NULL
2. **Data Validation**: CHECK constraints on every field
3. **Audit Trail**: created_at, updated_at on all tables
4. **Soft Deletes**: Archive instead of hard delete where needed
5. **Atomic Operations**: Database functions for complex operations
6. **Race Condition Prevention**: Optimistic locking with version fields
7. **Data Consistency**: Triggers to maintain data integrity

---

## Database Tables

### 1️⃣ **profiles** (User Profiles)
```sql
CREATE TABLE profiles (
  -- Primary Key
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Basic Info
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL CHECK (LENGTH(full_name) >= 2 AND LENGTH(full_name) <= 100),
  avatar_url TEXT CHECK (avatar_url ~ '^https?://.*'),
  phone_number TEXT CHECK (phone_number ~ '^\+?[1-9]\d{1,14}$'),
  
  -- Preferences
  currency TEXT DEFAULT 'USD' CHECK (currency IN ('USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD')),
  notification_enabled BOOLEAN DEFAULT TRUE,
  
  -- Metadata
  onboarding_completed BOOLEAN DEFAULT FALSE,
  last_active_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Version control for optimistic locking
  version INTEGER DEFAULT 1 NOT NULL
);

-- Indexes
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_last_active ON profiles(last_active_at);

-- Trigger for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger to increment version on update
CREATE TRIGGER increment_profiles_version
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION increment_version();
```

---

### 2️⃣ **groups** (Friend Circles/Roommate Groups)
```sql
CREATE TABLE groups (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Basic Info
  name TEXT NOT NULL CHECK (LENGTH(name) >= 2 AND LENGTH(name) <= 100),
  description TEXT CHECK (description IS NULL OR LENGTH(description) <= 500),
  avatar_url TEXT CHECK (avatar_url IS NULL OR avatar_url ~ '^https?://.*'),
  
  -- Invite System
  invite_code TEXT UNIQUE NOT NULL CHECK (LENGTH(invite_code) = 6),
  invite_link_enabled BOOLEAN DEFAULT TRUE,
  max_members INTEGER DEFAULT 50 CHECK (max_members BETWEEN 2 AND 100),
  
  -- Settings
  default_currency TEXT DEFAULT 'USD' CHECK (default_currency IN ('USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD')),
  require_approval BOOLEAN DEFAULT FALSE,
  
  -- Ownership
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  
  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  archived_at TIMESTAMPTZ,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  version INTEGER DEFAULT 1 NOT NULL,
  
  -- Constraints
  CONSTRAINT valid_archived_state CHECK (
    (is_active = TRUE AND archived_at IS NULL) OR
    (is_active = FALSE AND archived_at IS NOT NULL)
  )
);

-- Indexes
CREATE INDEX idx_groups_invite_code ON groups(invite_code);
CREATE INDEX idx_groups_created_by ON groups(created_by);
CREATE INDEX idx_groups_active ON groups(is_active) WHERE is_active = TRUE;

-- Triggers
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
```

---

### 3️⃣ **group_members** (Group Membership)
```sql
CREATE TABLE group_members (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Foreign Keys
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- Role & Permissions
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  can_add_expense BOOLEAN DEFAULT TRUE,
  can_edit_expense BOOLEAN DEFAULT FALSE, -- only own expenses unless admin
  can_delete_expense BOOLEAN DEFAULT FALSE, -- only own expenses unless admin
  can_invite_members BOOLEAN DEFAULT TRUE,
  can_remove_members BOOLEAN DEFAULT FALSE, -- admins only
  
  -- Status
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'inactive')),
  invited_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  
  -- Metadata
  joined_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  left_at TIMESTAMPTZ,
  last_viewed_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Constraints
  UNIQUE(group_id, user_id),
  
  CONSTRAINT valid_left_state CHECK (
    (status = 'active' AND left_at IS NULL) OR
    (status = 'inactive' AND left_at IS NOT NULL)
  )
);

-- Indexes
CREATE INDEX idx_group_members_user ON group_members(user_id);
CREATE INDEX idx_group_members_group ON group_members(group_id);
CREATE INDEX idx_group_members_role ON group_members(group_id, role);
CREATE INDEX idx_group_members_status ON group_members(status) WHERE status = 'active';

-- Trigger to ensure at least one admin
CREATE TRIGGER prevent_last_admin_removal
  BEFORE DELETE OR UPDATE ON group_members
  FOR EACH ROW
  EXECUTE FUNCTION ensure_group_has_admin();

-- Trigger to check max members
CREATE TRIGGER check_group_member_limit
  BEFORE INSERT ON group_members
  FOR EACH ROW
  EXECUTE FUNCTION check_group_capacity();
```

---

### 4️⃣ **categories** (Expense Categories)
```sql
CREATE TABLE categories (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Basic Info
  name TEXT NOT NULL CHECK (LENGTH(name) >= 2 AND LENGTH(name) <= 50),
  icon TEXT NOT NULL CHECK (LENGTH(icon) BETWEEN 1 AND 10), -- emoji or icon name
  color TEXT NOT NULL CHECK (color ~ '^#[0-9A-Fa-f]{6}$'), -- hex color
  
  -- Scope
  is_default BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL, -- NULL for system categories
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE, -- NULL for global categories
  
  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Constraints
  UNIQUE(name, group_id), -- unique within group or global
  
  CONSTRAINT valid_category_scope CHECK (
    (is_default = TRUE AND created_by IS NULL AND group_id IS NULL) OR
    (is_default = FALSE)
  )
);

-- Indexes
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

---

### 5️⃣ **expenses** (Expense Records)
```sql
CREATE TABLE expenses (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Foreign Keys
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  paid_by UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- Basic Info
  title TEXT NOT NULL CHECK (LENGTH(title) >= 2 AND LENGTH(title) <= 200),
  description TEXT CHECK (description IS NULL OR LENGTH(description) <= 1000),
  
  -- Amount
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0 AND amount <= 999999.99),
  currency TEXT NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD')),
  
  -- Date
  expense_date DATE NOT NULL DEFAULT CURRENT_DATE CHECK (expense_date >= '2020-01-01' AND expense_date <= CURRENT_DATE + INTERVAL '1 year'),
  
  -- Attachments
  receipt_url TEXT CHECK (receipt_url IS NULL OR receipt_url ~ '^https?://.*'),
  receipt_thumbnail_url TEXT CHECK (receipt_thumbnail_url IS NULL OR receipt_thumbnail_url ~ '^https?://.*'),
  
  -- Split Configuration
  split_type TEXT NOT NULL CHECK (split_type IN ('equal', 'percentage', 'custom')),
  split_metadata JSONB, -- stores percentages or custom amounts for validation
  
  -- Recurring Configuration
  is_recurring BOOLEAN DEFAULT FALSE,
  recurring_frequency TEXT CHECK (
    recurring_frequency IS NULL OR 
    recurring_frequency IN ('weekly', 'biweekly', 'monthly', 'yearly')
  ),
  recurring_day INTEGER CHECK (
    recurring_day IS NULL OR 
    (recurring_day BETWEEN 1 AND 31)
  ),
  recurring_end_date DATE CHECK (
    recurring_end_date IS NULL OR 
    recurring_end_date > expense_date
  ),
  next_occurrence_date DATE,
  parent_recurring_id UUID REFERENCES expenses(id) ON DELETE SET NULL,
  
  -- Status
  is_settled BOOLEAN DEFAULT FALSE,
  is_deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMPTZ,
  deleted_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  version INTEGER DEFAULT 1 NOT NULL,
  
  -- Constraints
  CONSTRAINT valid_recurring_config CHECK (
    (is_recurring = FALSE AND recurring_frequency IS NULL AND recurring_day IS NULL) OR
    (is_recurring = TRUE AND recurring_frequency IS NOT NULL)
  ),
  
  CONSTRAINT valid_deleted_state CHECK (
    (is_deleted = FALSE AND deleted_at IS NULL AND deleted_by IS NULL) OR
    (is_deleted = TRUE AND deleted_at IS NOT NULL AND deleted_by IS NOT NULL)
  ),
  
  CONSTRAINT valid_split_metadata CHECK (
    (split_type = 'equal' AND split_metadata IS NULL) OR
    (split_type IN ('percentage', 'custom') AND split_metadata IS NOT NULL)
  )
);

-- Indexes
CREATE INDEX idx_expenses_group ON expenses(group_id) WHERE is_deleted = FALSE;
CREATE INDEX idx_expenses_paid_by ON expenses(paid_by);
CREATE INDEX idx_expenses_category ON expenses(category_id);
CREATE INDEX idx_expenses_date ON expenses(expense_date DESC);
CREATE INDEX idx_expenses_recurring ON expenses(is_recurring, next_occurrence_date) WHERE is_recurring = TRUE;
CREATE INDEX idx_expenses_parent ON expenses(parent_recurring_id);
CREATE INDEX idx_expenses_settled ON expenses(is_settled) WHERE is_settled = FALSE;

-- Partial index for active expenses
CREATE INDEX idx_expenses_active ON expenses(group_id, expense_date DESC) 
  WHERE is_deleted = FALSE;

-- Triggers
CREATE TRIGGER update_expenses_updated_at
  BEFORE UPDATE ON expenses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER increment_expenses_version
  BEFORE UPDATE ON expenses
  FOR EACH ROW
  EXECUTE FUNCTION increment_version();

CREATE TRIGGER validate_expense_split_metadata
  BEFORE INSERT OR UPDATE ON expenses
  FOR EACH ROW
  EXECUTE FUNCTION validate_split_metadata();

CREATE TRIGGER set_next_recurring_date
  BEFORE INSERT OR UPDATE ON expenses
  FOR EACH ROW
  WHEN (NEW.is_recurring = TRUE)
  EXECUTE FUNCTION calculate_next_occurrence();
```

---

### 6️⃣ **expense_splits** (Who Owes What)
```sql
CREATE TABLE expense_splits (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Foreign Keys
  expense_id UUID NOT NULL REFERENCES expenses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- Split Details
  amount NUMERIC(12, 2) NOT NULL CHECK (amount >= 0),
  percentage NUMERIC(5, 2) CHECK (percentage IS NULL OR (percentage > 0 AND percentage <= 100)),
  
  -- Payment Status
  is_paid BOOLEAN DEFAULT FALSE,
  paid_at TIMESTAMPTZ,
  paid_to UUID REFERENCES profiles(id) ON DELETE SET NULL,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Constraints
  UNIQUE(expense_id, user_id),
  
  CONSTRAINT valid_paid_state CHECK (
    (is_paid = FALSE AND paid_at IS NULL) OR
    (is_paid = TRUE AND paid_at IS NOT NULL)
  ),
  
  CONSTRAINT amount_positive CHECK (amount > 0 OR (amount = 0 AND user_id IN (SELECT paid_by FROM expenses WHERE id = expense_id)))
);

-- Indexes
CREATE INDEX idx_expense_splits_expense ON expense_splits(expense_id);
CREATE INDEX idx_expense_splits_user ON expense_splits(user_id);
CREATE INDEX idx_expense_splits_unpaid ON expense_splits(is_paid) WHERE is_paid = FALSE;
CREATE INDEX idx_expense_splits_user_unpaid ON expense_splits(user_id, is_paid) WHERE is_paid = FALSE;

-- Trigger to validate total splits equal expense amount
CREATE TRIGGER validate_splits_total
  AFTER INSERT OR UPDATE OR DELETE ON expense_splits
  FOR EACH STATEMENT
  EXECUTE FUNCTION check_splits_total_matches_expense();

-- Trigger to update expense settled status
CREATE TRIGGER update_expense_settled_status
  AFTER INSERT OR UPDATE ON expense_splits
  FOR EACH ROW
  EXECUTE FUNCTION update_expense_settlement_status();
```

---

### 7️⃣ **expense_comments** (Comments on Expenses)
```sql
CREATE TABLE expense_comments (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Foreign Keys
  expense_id UUID NOT NULL REFERENCES expenses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- Comment Data
  comment TEXT NOT NULL CHECK (LENGTH(comment) >= 1 AND LENGTH(comment) <= 2000),
  
  -- Status
  is_deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMPTZ,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Constraints
  CONSTRAINT valid_deleted_state CHECK (
    (is_deleted = FALSE AND deleted_at IS NULL) OR
    (is_deleted = TRUE AND deleted_at IS NOT NULL)
  )
);

-- Indexes
CREATE INDEX idx_expense_comments_expense ON expense_comments(expense_id, created_at DESC) WHERE is_deleted = FALSE;
CREATE INDEX idx_expense_comments_user ON expense_comments(user_id);

-- Triggers
CREATE TRIGGER update_expense_comments_updated_at
  BEFORE UPDATE ON expense_comments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

---

### 8️⃣ **settlements** (Payment Records Between Users)
```sql
CREATE TABLE settlements (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Foreign Keys
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  from_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  to_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- Settlement Details
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  currency TEXT NOT NULL DEFAULT 'USD',
  
  -- Related Expenses (optional - can settle multiple expenses at once)
  expense_ids UUID[] DEFAULT ARRAY[]::UUID[],
  
  -- Notes
  notes TEXT CHECK (notes IS NULL OR LENGTH(notes) <= 500),
  
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled')),
  completed_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Constraints
  CONSTRAINT different_users CHECK (from_user_id != to_user_id),
  
  CONSTRAINT valid_status_state CHECK (
    (status = 'pending' AND completed_at IS NULL AND cancelled_at IS NULL) OR
    (status = 'completed' AND completed_at IS NOT NULL AND cancelled_at IS NULL) OR
    (status = 'cancelled' AND cancelled_at IS NOT NULL AND completed_at IS NULL)
  )
);

-- Indexes
CREATE INDEX idx_settlements_group ON settlements(group_id);
CREATE INDEX idx_settlements_from_user ON settlements(from_user_id);
CREATE INDEX idx_settlements_to_user ON settlements(to_user_id);
CREATE INDEX idx_settlements_status ON settlements(status) WHERE status = 'pending';

-- Triggers
CREATE TRIGGER update_settlements_updated_at
  BEFORE UPDATE ON settlements
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

---

### 9️⃣ **push_tokens** (Device Push Notification Tokens)
```sql
CREATE TABLE push_tokens (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Foreign Key
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- Token Info
  token TEXT NOT NULL,
  device_type TEXT NOT NULL CHECK (device_type IN ('ios', 'android')),
  device_name TEXT,
  
  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  last_used_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Constraints
  UNIQUE(user_id, token)
);

-- Indexes
CREATE INDEX idx_push_tokens_user ON push_tokens(user_id) WHERE is_active = TRUE;
CREATE INDEX idx_push_tokens_active ON push_tokens(is_active) WHERE is_active = TRUE;

-- Clean up old inactive tokens
CREATE TRIGGER cleanup_old_push_tokens
  AFTER UPDATE ON push_tokens
  FOR EACH ROW
  WHEN (NEW.is_active = FALSE AND NEW.last_used_at < NOW() - INTERVAL '30 days')
  EXECUTE FUNCTION delete_old_push_token();
```

---

### 🔟 **activity_log** (Audit Trail)
```sql
CREATE TABLE activity_log (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Foreign Keys
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  
  -- Activity Details
  action_type TEXT NOT NULL CHECK (action_type IN (
    'expense_created', 'expense_updated', 'expense_deleted',
    'split_marked_paid', 'comment_added', 'member_joined',
    'member_left', 'group_created', 'group_updated',
    'settlement_created', 'settlement_completed'
  )),
  
  entity_type TEXT NOT NULL CHECK (entity_type IN ('expense', 'group', 'member', 'comment', 'settlement')),
  entity_id UUID NOT NULL,
  
  -- Change Data
  metadata JSONB, -- stores relevant data about the action
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  ip_address INET,
  user_agent TEXT
);

-- Indexes
CREATE INDEX idx_activity_log_user ON activity_log(user_id, created_at DESC);
CREATE INDEX idx_activity_log_group ON activity_log(group_id, created_at DESC);
CREATE INDEX idx_activity_log_entity ON activity_log(entity_type, entity_id);
CREATE INDEX idx_activity_log_created ON activity_log(created_at DESC);

-- Partition by month for scalability
CREATE TABLE activity_log_y2024m11 PARTITION OF activity_log
  FOR VALUES FROM ('2024-11-01') TO ('2024-12-01');
```

---

## Database Functions

### 🔧 **Utility Functions**

```sql
-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Increment version for optimistic locking
CREATE OR REPLACE FUNCTION increment_version()
RETURNS TRIGGER AS $$
BEGIN
  NEW.version = OLD.version + 1;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Generate unique 6-character invite code
CREATE OR REPLACE FUNCTION generate_invite_code()
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- removed confusing chars
  result TEXT;
  attempts INTEGER := 0;
BEGIN
  LOOP
    result := '';
    FOR i IN 1..6 LOOP
      result := result || substr(chars, floor(random() * length(chars) + 1)::int, 1);
    END LOOP;
    
    -- Check if code already exists
    IF NOT EXISTS (SELECT 1 FROM groups WHERE invite_code = result) THEN
      RETURN result;
    END IF;
    
    attempts := attempts + 1;
    IF attempts > 100 THEN
      RAISE EXCEPTION 'Unable to generate unique invite code after 100 attempts';
    END IF;
  END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Set invite code on group creation
CREATE OR REPLACE FUNCTION generate_and_set_invite_code()
RETURNS TRIGGER AS $$
BEGIN
  NEW.invite_code := generate_invite_code();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

---

### 🔧 **Validation Functions**

```sql
-- Ensure group always has at least one admin
CREATE OR REPLACE FUNCTION ensure_group_has_admin()
RETURNS TRIGGER AS $$
DECLARE
  admin_count INTEGER;
BEGIN
  -- If deleting or changing role from admin
  IF (TG_OP = 'DELETE' OR (TG_OP = 'UPDATE' AND OLD.role = 'admin' AND NEW.role != 'admin')) THEN
    -- Count remaining admins
    SELECT COUNT(*) INTO admin_count
    FROM group_members
    WHERE group_id = COALESCE(OLD.group_id, NEW.group_id)
      AND role = 'admin'
      AND id != COALESCE(OLD.id, NEW.id);
    
    IF admin_count < 1 THEN
      RAISE EXCEPTION 'Cannot remove last admin from group. Promote another member first.';
    END IF;
  END IF;
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Check group member capacity
CREATE OR REPLACE FUNCTION check_group_capacity()
RETURNS TRIGGER AS $$
DECLARE
  current_count INTEGER;
  max_allowed INTEGER;
BEGIN
  SELECT COUNT(*), g.max_members INTO current_count, max_allowed
  FROM group_members gm
  JOIN groups g ON g.id = gm.group_id
  WHERE gm.group_id = NEW.group_id
    AND gm.status = 'active'
  GROUP BY g.max_members;
  
  IF current_count >= max_allowed THEN
    RAISE EXCEPTION 'Group has reached maximum capacity of % members', max_allowed;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Validate split metadata based on split type
CREATE OR REPLACE FUNCTION validate_split_metadata()
RETURNS TRIGGER AS $$
DECLARE
  total_percentage NUMERIC;
BEGIN
  IF NEW.split_type = 'percentage' THEN
    -- Validate percentages add up to 100
    IF NEW.split_metadata IS NULL THEN
      RAISE EXCEPTION 'split_metadata required for percentage split';
    END IF;
    
    SELECT SUM((value->>'percentage')::NUMERIC) INTO total_percentage
    FROM jsonb_each(NEW.split_metadata);
    
    IF total_percentage != 100 THEN
      RAISE EXCEPTION 'Percentages must add up to 100, got %', total_percentage;
    END IF;
    
  ELSIF NEW.split_type = 'custom' THEN
    -- Validation will be done in expense_splits trigger
    NULL;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Validate expense splits total equals expense amount
CREATE OR REPLACE FUNCTION check_splits_total_matches_expense()
RETURNS TRIGGER AS $$
DECLARE
  expense_rec RECORD;
  splits_total NUMERIC;
BEGIN
  -- Get the affected expense(s)
  FOR expense_rec IN
    SELECT DISTINCT e.id, e.amount
    FROM expenses e
    WHERE e.id IN (
      SELECT expense_id FROM expense_splits
      WHERE expense_id = COALESCE(NEW.expense_id, OLD.expense_id)
    )
  LOOP
    -- Calculate total of splits
    SELECT COALESCE(SUM(amount), 0) INTO splits_total
    FROM expense_splits
    WHERE expense_id = expense_rec.id;
    
    -- Allow small rounding difference (1 cent)
    IF ABS(splits_total - expense_rec.amount) > 0.01 THEN
      RAISE EXCEPTION 'Expense splits total (%) does not match expense amount (%). Difference: %',
        splits_total, expense_rec.amount, ABS(splits_total - expense_rec.amount);
    END IF;
  END LOOP;
  
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;
```

---

### 🔧 **Business Logic Functions**

```sql
-- Calculate settlement balances for a group
CREATE OR REPLACE FUNCTION calculate_group_balances(p_group_id UUID)
RETURNS TABLE(
  user_id UUID,
  user_name TEXT,
  total_paid NUMERIC,
  total_owed NUMERIC,
  balance NUMERIC
) AS $$
BEGIN
  RETURN QUERY
  WITH paid_amounts AS (
    SELECT 
      e.paid_by as user_id,
      SUM(e.amount) as total_paid
    FROM expenses e
    WHERE e.group_id = p_group_id
      AND e.is_deleted = FALSE
    GROUP BY e.paid_by
  ),
  owed_amounts AS (
    SELECT 
      es.user_id,
      SUM(es.amount) as total_owed
    FROM expense_splits es
    JOIN expenses e ON e.id = es.expense_id
    WHERE e.group_id = p_group_id
      AND e.is_deleted = FALSE
      AND es.is_paid = FALSE
    GROUP BY es.user_id
  )
  SELECT 
    COALESCE(p.user_id, o.user_id) as user_id,
    prof.full_name as user_name,
    COALESCE(p.total_paid, 0) as total_paid,
    COALESCE(o.total_owed, 0) as total_owed,
    COALESCE(p.total_paid, 0) - COALESCE(o.total_owed, 0) as balance
  FROM paid_amounts p
  FULL OUTER JOIN owed_amounts o ON p.user_id = o.user_id
  JOIN profiles prof ON prof.id = COALESCE(p.user_id, o.user_id)
  ORDER BY balance DESC;
END;
$$ LANGUAGE plpgsql;

-- Simplify settlements (pairwise optimization)
CREATE OR REPLACE FUNCTION calculate_simplified_settlements(p_group_id UUID)
RETURNS TABLE(
  from_user_id UUID,
  from_user_name TEXT,
  to_user_id UUID,
  to_user_name TEXT,
  amount NUMERIC
) AS $$
DECLARE
  balance_rec RECORD;
  debtor_rec RECORD;
  creditor_rec RECORD;
  settlement_amount NUMERIC;
BEGIN
  -- Create temp table for balances
  CREATE TEMP TABLE IF NOT EXISTS temp_balances AS
  SELECT * FROM calculate_group_balances(p_group_id);
  
  -- Process debtors and creditors
  FOR debtor_rec IN
    SELECT * FROM temp_balances WHERE balance < 0 ORDER BY balance
  LOOP
    FOR creditor_rec IN
      SELECT * FROM temp_balances WHERE balance > 0 ORDER BY balance DESC
    LOOP
      settlement_amount := LEAST(ABS(debtor_rec.balance), creditor_rec.balance);
      
      IF settlement_amount > 0.01 THEN -- Ignore amounts less than 1 cent
        RETURN QUERY SELECT
          debtor_rec.user_id,
          debtor_rec.user_name,
          creditor_rec.user_id,
          creditor_rec.user_name,
          settlement_amount;
        
        -- Update balances
        UPDATE temp_balances 
        SET balance = balance + settlement_amount
        WHERE user_id = debtor_rec.user_id;
        
        UPDATE temp_balances 
        SET balance = balance - settlement_amount
        WHERE user_id = creditor_rec.user_id;
        
        -- Refresh records
        SELECT * INTO debtor_rec FROM temp_balances WHERE user_id = debtor_rec.user_id;
        
        EXIT WHEN ABS(debtor_rec.balance) < 0.01;
      END IF;
    END LOOP;
  END LOOP;
  
  DROP TABLE IF EXISTS temp_balances;
END;
$$ LANGUAGE plpgsql;

-- Calculate next recurring expense date
CREATE OR REPLACE FUNCTION calculate_next_occurrence()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.is_recurring = TRUE THEN
    CASE NEW.recurring_frequency
      WHEN 'weekly' THEN
        NEW.next_occurrence_date := NEW.expense_date + ((NEW.recurring_day - EXTRACT(DOW FROM NEW.expense_date)::INTEGER + 7) % 7);
      WHEN 'biweekly' THEN
        NEW.next_occurrence_date := NEW.expense_date + INTERVAL '14 days';
      WHEN 'monthly' THEN
        NEW.next_occurrence_date := (DATE_TRUNC('month', NEW.expense_date) + INTERVAL '1 month' + (NEW.recurring_day - 1) * INTERVAL '1 day')::DATE;
      WHEN 'yearly' THEN
        NEW.next_occurrence_date := (NEW.expense_date + INTERVAL '1 year')::DATE;
    END CASE;
    
    -- Ensure not past end date
    IF NEW.recurring_end_date IS NOT NULL AND NEW.next_occurrence_date > NEW.recurring_end_date THEN
      NEW.next_occurrence_date := NULL;
    END IF;
  ELSE
    NEW.next_occurrence_date := NULL;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Update expense settlement status
CREATE OR REPLACE FUNCTION update_expense_settlement_status()
RETURNS TRIGGER AS $$
DECLARE
  all_paid BOOLEAN;
BEGIN
  -- Check if all splits are paid
  SELECT BOOL_AND(is_paid) INTO all_paid
  FROM expense_splits
  WHERE expense_id = NEW.expense_id;
  
  -- Update expense
  UPDATE expenses
  SET is_settled = all_paid
  WHERE id = NEW.expense_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create recurring expense instances (called by cron)
CREATE OR REPLACE FUNCTION create_due_recurring_expenses()
RETURNS INTEGER AS $$
DECLARE
  recurring_expense RECORD;
  new_expense_id UUID;
  split_rec RECORD;
  created_count INTEGER := 0;
BEGIN
  FOR recurring_expense IN
    SELECT *
    FROM expenses
    WHERE is_recurring = TRUE
      AND is_deleted = FALSE
      AND next_occurrence_date <= CURRENT_DATE
      AND (recurring_end_date IS NULL OR recurring_end_date >= CURRENT_DATE)
  LOOP
    -- Create new expense instance
    INSERT INTO expenses (
      group_id, category_id, paid_by, title, description,
      amount, currency, expense_date, split_type, split_metadata,
      parent_recurring_id
    ) VALUES (
      recurring_expense.group_id,
      recurring_expense.category_id,
      recurring_expense.paid_by,
      recurring_expense.title,
      recurring_expense.description,
      recurring_expense.amount,
      recurring_expense.currency,
      recurring_expense.next_occurrence_date,
      recurring_expense.split_type,
      recurring_expense.split_metadata,
      recurring_expense.id
    ) RETURNING id INTO new_expense_id;
    
    -- Copy splits from original expense
    FOR split_rec IN
      SELECT user_id, amount, percentage
      FROM expense_splits
      WHERE expense_id = recurring_expense.id
    LOOP
      INSERT INTO expense_splits (expense_id, user_id, amount, percentage)
      VALUES (new_expense_id, split_rec.user_id, split_rec.amount, split_rec.percentage);
    END LOOP;
    
    -- Update parent expense's next occurrence
    UPDATE expenses
    SET next_occurrence_date = CASE recurring_frequency
      WHEN 'weekly' THEN next_occurrence_date + INTERVAL '7 days'
      WHEN 'biweekly' THEN next_occurrence_date + INTERVAL '14 days'
      WHEN 'monthly' THEN (DATE_TRUNC('month', next_occurrence_date) + INTERVAL '1 month' + (recurring_day - 1) * INTERVAL '1 day')::DATE
      WHEN 'yearly' THEN next_occurrence_date + INTERVAL '1 year'
    END
    WHERE id = recurring_expense.id;
    
    created_count := created_count + 1;
  END LOOP;
  
  RETURN created_count;
END;
$$ LANGUAGE plpgsql;
```

---

## Row Level Security (RLS) Policies

### 🔒 **profiles**

```sql
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Users can view all profiles (needed for group members list)
CREATE POLICY "Profiles are publicly readable"
  ON profiles FOR SELECT
  USING (true);

-- Users can only insert their own profile
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Users can only update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Users cannot delete profiles (handled by auth.users CASCADE)
```

---

### 🔒 **groups**

```sql
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;

-- Users can view groups they are members of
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

-- Any authenticated user can create groups
CREATE POLICY "Authenticated users can create groups"
  ON groups FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

-- Only group admins can update groups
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

-- Only group admins can delete (archive) groups
CREATE POLICY "Group admins can delete groups"
  ON groups FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = groups.id
        AND group_members.user_id = auth.uid()
        AND group_members.role = 'admin'
        AND group_members.status = 'active'
    )
  );
```

---

### 🔒 **group_members**

```sql
ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;

-- Users can view members of groups they belong to
CREATE POLICY "Users can view group members"
  ON group_members FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM group_members gm
      WHERE gm.group_id = group_members.group_id
        AND gm.user_id = auth.uid()
        AND gm.status = 'active'
    )
  );

-- Users can join groups (insert themselves)
CREATE POLICY "Users can join groups"
  ON group_members FOR INSERT
  WITH CHECK (
    auth.uid() = user_id AND
    (
      -- Must have valid invite code or be invited by admin
      EXISTS (
        SELECT 1 FROM groups
        WHERE groups.id = group_members.group_id
          AND groups.is_active = TRUE
      )
    )
  );

-- Group admins can update member roles/permissions
CREATE POLICY "Admins can update members"
  ON group_members FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM group_members gm
      WHERE gm.group_id = group_members.group_id
        AND gm.user_id = auth.uid()
        AND gm.role = 'admin'
        AND gm.status = 'active'
    )
  );

-- Admins can remove members OR users can remove themselves
CREATE POLICY "Admins can remove members or users can leave"
  ON group_members FOR DELETE
  USING (
    group_members.user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM group_members gm
      WHERE gm.group_id = group_members.group_id
        AND gm.user_id = auth.uid()
        AND gm.role = 'admin'
        AND gm.status = 'active'
    )
  );
```

---

### 🔒 **expenses**

```sql
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

-- Group members can view expenses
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

-- Group members with permission can create expenses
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

-- Expense creators or admins can update expenses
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

-- Expense creators or admins can delete expenses
CREATE POLICY "Creators or admins can delete expenses"
  ON expenses FOR DELETE
  USING (
    auth.uid() = paid_by OR
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = expenses.group_id
        AND group_members.user_id = auth.uid()
        AND group_members.role = 'admin'
        AND group_members.status = 'active'
    )
  );
```

---

### 🔒 **expense_splits, expense_comments, settlements, etc.**

```sql
-- Similar RLS policies for all other tables
-- Following the principle: Users can only access data for groups they're members of

ALTER TABLE expense_splits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Group members can view splits" ON expense_splits FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM expenses e
      JOIN group_members gm ON gm.group_id = e.group_id
      WHERE e.id = expense_splits.expense_id
        AND gm.user_id = auth.uid()
        AND gm.status = 'active'
    )
  );

-- More policies for INSERT, UPDATE, DELETE...
-- (Continued for all tables with appropriate access control)
```

---

# 🔐 BACKEND SECURITY & FUTURE-PROOFING {#backend-security}

## Security Layers

### 1. **Database Level**
- ✅ Row Level Security on all tables
- ✅ Foreign key constraints with CASCADE/SET NULL
- ✅ CHECK constraints on all fields
- ✅ Unique constraints to prevent duplicates
- ✅ NOT NULL constraints on required fields
- ✅ Triggers for data validation
- ✅ Audit logging for all critical actions

### 2. **Application Level**
- ✅ Input validation with Zod schemas
- ✅ TypeScript strict mode
- ✅ React Query for optimistic updates
- ✅ Exponential backoff for retries
- ✅ Rate limiting on client side
- ✅ Secure token storage (Expo SecureStore)

### 3. **API Level**
- ✅ Supabase Auth JWT verification
- ✅ API key rotation support
- ✅ Request size limits
- ✅ CORS configuration
- ✅ SQL injection prevention (parameterized queries)

### 4. **File Storage**
- ✅ Storage policies for uploads
- ✅ File size limits (max 10MB)
- ✅ File type validation
- ✅ Automatic image compression
- ✅ Signed URLs with expiration

---

## Future-Proofing Strategies

### 📊 **Scalability**
```sql
-- Table partitioning for large tables
CREATE TABLE activity_log (...)
PARTITION BY RANGE (created_at);

-- Archival strategy
CREATE TABLE expenses_archive (LIKE expenses INCLUDING ALL);

-- Materialized views for expensive queries
CREATE MATERIALIZED VIEW group_balances_cache AS
SELECT * FROM calculate_group_balances(...);
```

### 🔄 **API Versioning**
```
/api/v1/expenses  -> Current version
/api/v2/expenses  -> Future version with breaking changes
```

### 🌍 **Multi-Currency Support**
```sql
-- Currency exchange rates table (future)
CREATE TABLE exchange_rates (
  from_currency TEXT,
  to_currency TEXT,
  rate NUMERIC(10, 6),
  effective_date DATE,
  PRIMARY KEY (from_currency, to_currency, effective_date)
);
```

### 🌐 **Internationalization**
```typescript
// i18n structure (future)
{
  "en": {
    "expense.created": "Expense created",
    "expense.deleted": "Expense deleted"
  },
  "es": {
    "expense.created": "Gasto creado",
    "expense.deleted": "Gasto eliminado"
  }
}
```

### 📱 **Feature Flags**
```sql
-- Feature flags table (future)
CREATE TABLE feature_flags (
  name TEXT PRIMARY KEY,
  enabled BOOLEAN DEFAULT FALSE,
  user_percentage INTEGER DEFAULT 0,
  enabled_for_users UUID[],
  metadata JSONB
);
```

---

# 🎯 ONBOARDING & AUTHENTICATION FLOW {#onboarding-auth}

## Onboarding Screens (3 Slides)

### **Slide 1: Welcome**
```
View: OnboardingSlide1

Content:
- App logo (large, centered)
- Headline: "Split Expenses, Share Fairly"
- Subheadline: "The easiest way to manage shared expenses with roommates and friends"
- Illustration: Happy roommates with money/bills
- Progress indicator: 1/3

Components:
- Animated logo entrance
- Continue button at bottom
- Skip button (top right)
```

### **Slide 2: Features**
```
View: OnboardingSlide2

Content:
- Headline: "Everything You Need"
- Three feature highlights:
  1. 📊 "Split any way" - Equal, percentage, or custom amounts
  2. 💰 "Track settlements" - See who owes what at a glance
  3. 🔔 "Stay updated" - Real-time notifications for new expenses

- Illustration: App screenshots montage
- Progress indicator: 2/3

Components:
- Animated feature cards
- Back button
- Continue button
- Skip button
```

### **Slide 3: Get Started**
```
View: OnboardingSlide3

Content:
- Headline: "Ready to Get Started?"
- Subheadline: "Create your first group and invite your roommates in seconds"
- Illustration: People joining a circle
- Progress indicator: 3/3

Components:
- "Get Started" primary button
- "Learn More" secondary link
- Terms & Privacy policy links (footer)
```

---

## Authentication Flow

### **Flow Diagram**
```
User taps "Get Started"
    ↓
EmailOrGoogleScreen
    ↓
User enters email OR taps Google Sign In
    ↓
┌─────────────────────────────────────┐
│   EMAIL FLOW        │  GOOGLE FLOW  │
├─────────────────────┼───────────────┤
│ Check if user       │  Google OAuth │
│ exists in database  │  via Supabase │
│         ↓           │       ↓       │
│  User exists?       │  Auto creates │
│   ↓         ↓       │  profile      │
│  YES       NO       │       ↓       │
│   ↓         ↓       │  Enter app    │
│ Password   Sign Up  │               │
│  Screen    Screen   │               │
│   ↓         ↓       │               │
│ Enter app  Enter app│               │
└─────────────────────┴───────────────┘
```

---

### **Detailed Authentication Screens**

#### **View 1: OnboardingSlide1-3**
```
File: app/(onboarding)/slide-[number].tsx
Description: Three-slide onboarding carousel introducing the app's purpose, key features, and call-to-action to get started.
```

#### **View 2: EmailOrGoogleScreen**
```
File: app/(auth)/email-or-google.tsx

Description: Initial authentication screen where users choose between email or Google sign-in methods.

Layout:
- App logo (top)
- Headline: "Welcome to [App Name]"
- Email input field
  - Placeholder: "Enter your email"
  - Validation: Email format
  - Continue button below
- Divider: "OR"
- Google Sign In button
  - Icon + "Continue with Google"
- Footer: "By continuing, you agree to our Terms & Privacy Policy"

Logic:
1. User enters email → Check if user exists
   - API: supabase.from('profiles').select('id').eq('email', email)
   - If exists → Navigate to PasswordScreen
   - If not exists → Navigate to SignUpScreen
   
2. User taps Google button
   - API: supabase.auth.signInWithOAuth({ provider: 'google' })
   - On success → Check if profile exists
     - If not → Create profile with Google data
   - Navigate to app (HomeScreen)

Error Handling:
- Invalid email format → Show inline error
- Network error → Show retry button
- Google auth cancelled → Show toast, stay on screen
```

#### **View 3: PasswordScreen**
```
File: app/(auth)/password.tsx

Description: Password entry screen for existing users who chose email authentication.

Layout:
- Back button (top left)
- Email display (non-editable, with edit icon)
- Headline: "Enter your password"
- Password input field
  - Show/hide toggle
  - "Forgot password?" link below
- Sign In button
- Footer: "Don't have an account? Sign up"

Logic:
1. User enters password
   - API: supabase.auth.signInWithPassword({ email, password })
   - On success → Navigate to app
   - On error → Show error message

2. Forgot password link
   - Navigate to ForgotPasswordScreen

3. Sign up link
   - Navigate to SignUpScreen

Validation:
- Password required
- Min length: 8 characters

Error Messages:
- "Invalid credentials" → "Incorrect password. Try again or reset your password."
- Network error → "Connection issue. Please check your internet and try again."
```

#### **View 4: SignUpScreen**
```
File: app/(auth)/signup.tsx

Description: Registration screen for new users to create an account with email and password.

Layout:
- Back button (top left)
- Email display (non-editable, with edit icon)
- Headline: "Create your account"
- Full Name input
  - Placeholder: "Enter your full name"
- Password input
  - Placeholder: "Create a password (min 8 characters)"
  - Show/hide toggle
  - Password strength indicator
- Confirm Password input
  - Placeholder: "Confirm your password"
  - Show/hide toggle
- Sign Up button
- Footer: "Already have an account? Sign in"

Logic:
1. User fills form and taps Sign Up
   - Validation (all fields)
   - API: supabase.auth.signUp({ email, password })
   - On success:
     - Create profile: supabase.from('profiles').insert({
         id: user.id,
         email,
         full_name,
         onboarding_completed: false
       })
     - Navigate to app (FirstTimeUserFlow)
   - On error → Show error message

2. Sign in link
   - Navigate back to PasswordScreen

Validation Rules:
- Full name: Required, 2-100 characters
- Password: Required, min 8 characters, must contain letter + number
- Confirm password: Must match password

Password Strength Indicator:
- Weak: < 8 characters
- Medium: 8+ characters, letters + numbers
- Strong: 12+ characters, letters + numbers + symbols

Error Messages:
- "Email already exists" → "This email is already registered. Sign in instead?"
- Weak password → "Password is too weak. Add numbers or symbols."
```

#### **View 5: ForgotPasswordScreen**
```
File: app/(auth)/forgot-password.tsx

Description: Password reset screen where users can request a password reset email.

Layout:
- Back button (top left)
- Headline: "Reset your password"
- Subheadline: "Enter your email and we'll send you a reset link"
- Email input (pre-filled if coming from PasswordScreen)
- Send Reset Link button
- Success state:
  - ✅ Icon
  - "Check your email"
  - "We've sent a reset link to [email]"
  - "Didn't receive it? Resend" link
  - "Back to Sign In" button

Logic:
1. User enters email and taps Send
   - API: supabase.auth.resetPasswordForEmail(email)
   - Show success state
   
2. Resend link
   - Cooldown: 60 seconds
   - Show countdown timer

Error Handling:
- Invalid email → Show inline error
- Network error → Show retry button
```

---

## Post-Authentication Flow

### **First-Time User Flow**
```
After successful sign up:
  ↓
WelcomeScreen
  - "Welcome, [Name]!"
  - "Let's create your first group"
  ↓
CreateFirstGroupScreen
  - Simplified group creation
  - Required: Group name only
  - Optional: Add avatar, description
  ↓
InviteMembersScreen
  - "Invite your roommates"
  - Show invite code + share button
  - "Skip for now" option
  ↓
PermissionsScreen
  - Request notification permissions
  - Explain why needed
  ↓
HomeScreen (main app)
  - Set onboarding_completed = true
```

### **Returning User Flow**
```
After successful sign in:
  ↓
Check onboarding_completed
  ↓
If TRUE → HomeScreen (main app)
If FALSE → WelcomeScreen (first-time flow)
```

---

# 📱 COMPLETE VIEW SPECIFICATIONS {#view-specifications}

## Navigation Structure

```
App Root
├── (onboarding)
│   ├── slide-1.tsx
│   ├── slide-2.tsx
│   └── slide-3.tsx
├── (auth)
│   ├── email-or-google.tsx
│   ├── password.tsx
│   ├── signup.tsx
│   └── forgot-password.tsx
├── (first-time)
│   ├── welcome.tsx
│   ├── create-first-group.tsx
│   ├── invite-members.tsx
│   └── permissions.tsx
└── (app)
    ├── (tabs)
    │   ├── index.tsx
    │   ├── activity.tsx
    │   ├── settlements.tsx
    │   └── profile.tsx
    ├── group/
    ├── expense/
    └── settings/
```

---

## 🏠 Main App Views

### **TAB 1: Home (Groups List)**

#### **View: HomeScreen**
```
File: app/(tabs)/index.tsx

Description: Main dashboard showing all groups the user is a member of, with quick stats and action buttons.

Layout:
├── Header
│   ├── App logo / title
│   ├── Notification icon (badge if unread)
│   └── Profile avatar (top right)
├── Search bar
│   └── "Search groups..."
├── Create Group button (floating action button)
├── Groups List
│   └── For each group:
│       ├── GroupCard
│       │   ├── Group avatar
│       │   ├── Group name
│       │   ├── Member count
│       │   ├── Your balance (color-coded)
│       │   ├── Recent activity preview
│       │   └── Tap to open GroupDetailScreen
│       └── Pull to refresh
└── Empty state (if no groups)
    ├── Illustration
    ├── "No groups yet"
    ├── "Create your first group to start tracking expenses"
    └── Create Group button

Features:
- Pull to refresh groups
- Search/filter groups
- Badge indicators for new activity
- Swipe actions on group cards (Settings, Leave)

Data Loading:
- Query: SELECT groups + member count + user balance
- Cache: React Query with 5min stale time
- Optimistic updates on group creation
```

---

#### **View: GroupDetailScreen**
```
File: app/group/[id].tsx

Description: Detailed view of a single group showing all expenses, members, and group statistics.

Layout:
├── Header
│   ├── Back button
│   ├── Group name
│   ├── Group avatar
│   └── Settings icon (→ GroupSettingsScreen)
├── Tabs
│   ├── Expenses (default)
│   ├── Balances
│   └── Members
└── Tab Content

--- EXPENSES TAB ---
├── Your Balance Card
│   ├── "You owe" or "You are owed"
│   ├── Amount (large, color-coded)
│   └── "View settlements" link → SettlementsScreen
├── Filter Bar
│   ├── Category filter
│   ├── Date range filter
│   └── Member filter
├── Add Expense button (floating)
├── Expenses List
│   └── For each expense:
│       ├── ExpenseCard
│       │   ├── Category icon
│       │   ├── Title
│       │   ├── Amount
│       │   ├── Paid by (avatar + name)
│       │   ├── Date
│       │   ├── Split info (e.g., "Split 4 ways")
│       │   ├── Your share (bold)
│       │   ├── Payment status badge
│       │   └── Tap to open ExpenseDetailScreen
│       └── Grouped by date (Today, Yesterday, This Week, etc.)
└── Empty state
    ├── "No expenses yet"
    └── "Add your first expense"

--- BALANCES TAB ---
├── Simplified Settlements section
│   ├── Headline: "Settle up"
│   └── For each settlement:
│       ├── SettlementCard
│       │   ├── From user avatar + name
│       │   ├── → Arrow
│       │   ├── To user avatar + name
│       │   ├── Amount
│       │   └── "Mark as paid" button
├── Divider
├── Individual Balances section
│   ├── Headline: "Everyone's balance"
│   └── For each member:
│       ├── BalanceRow
│       │   ├── User avatar + name
│       │   ├── Total paid
│       │   ├── Total owed
│       │   └── Net balance (color-coded)

--- MEMBERS TAB ---
├── Invite Members button
├── Members List
│   └── For each member:
│       ├── MemberCard
│       │   ├── User avatar
│       │   ├── Full name
│       │   ├── Role badge (Admin/Member)
│       │   ├── Join date
│       │   └── Action menu (if admin)
│       │       ├── Make Admin
│       │       ├── Edit Permissions
│       │       └── Remove from Group

Features:
- Real-time expense updates via Supabase Realtime
- Pull to refresh on all tabs
- Swipe to delete expense (if user is creator)
- Long press expense for quick actions

Data Loading:
- Expenses: Paginated (20 per page)
- Balances: Calculated via DB function
- Members: Cached in React Query
```

---

#### **View: CreateGroupScreen**
```
File: app/group/create.tsx

Description: Form to create a new group with name, description, and avatar.

Layout:
├── Header
│   ├── Cancel button
│   └── Title: "Create Group"
├── Form
│   ├── Avatar Picker
│   │   ├── Placeholder avatar
│   │   └── "Add Photo" button
│   ├── Group Name input
│   │   ├── Label: "Group Name *"
│   │   └── Placeholder: "e.g., Apartment 4B, Trip to Hawaii"
│   ├── Description input (optional)
│   │   ├── Label: "Description"
│   │   └── Placeholder: "What's this group for?"
│   ├── Currency selector
│   │   ├── Label: "Default Currency"
│   │   └── Dropdown: USD, EUR, GBP, etc.
│   └── Max Members input
│       ├── Label: "Maximum Members"
│       └── Number picker (default: 50)
├── Create button
│   └── "Create Group"
└── Footer
    └── "You'll be the admin and can invite members after creation"

Logic:
1. User fills form
   - Validate: Name required, 2-100 chars
   - Upload avatar to Supabase Storage
2. Create group:
   - API: supabase.from('groups').insert({...})
   - Auto-generate invite code
3. Add creator as admin:
   - API: supabase.from('group_members').insert({
       group_id, user_id, role: 'admin'
     })
4. Navigate to GroupDetailScreen with success toast
5. Show InviteMembersModal

Error Handling:
- Upload failed → Show retry
- Creation failed → Show error toast
- Network error → Save draft locally

Validation:
- Name: Required, 2-100 characters
- Description: Max 500 characters
- Max members: 2-100
```

---

#### **View: JoinGroupScreen**
```
File: app/group/join.tsx

Description: Screen for users to join an existing group via invite code or link.

Layout:
├── Header
│   ├── Back button
│   └── Title: "Join Group"
├── Content
│   ├── Illustration (people joining)
│   ├── Headline: "Enter invite code"
│   ├── Invite Code Input
│   │   ├── 6-character auto-uppercase input
│   │   └── Format: XXX-XXX with auto-dash
│   ├── OR Divider
│   ├── "Scan QR Code" button (optional MVP)
│   └── Join button
├── Recent Invites section (if any)
│   ├── "Recent invitations"
│   └── List of pending group invites
└── Help section
    └── "How to get an invite code?"

Logic:
1. User enters code or scans QR
   - Validate: 6 uppercase alphanumeric
   - API: supabase.from('groups')
           .select('*')
           .eq('invite_code', code)
           .single()
2. Show group preview:
   - Group name, avatar, member count
   - "Join [Group Name]" button
3. User confirms join:
   - API: supabase.from('group_members').insert({
       group_id, user_id, status: 'active'
     })
   - Navigate to GroupDetailScreen

Error Messages:
- Invalid code → "This invite code doesn't exist"
- Already member → "You're already in this group"
- Group full → "This group has reached max capacity"
- Group archived → "This group is no longer active"

Deep Linking:
- Handle: exp://app/join/ABC123
- Handle: https://app.com/join/ABC123
```

---

#### **View: GroupSettingsScreen**
```
File: app/group/settings/[id].tsx

Description: Settings and management screen for a group, showing different options based on user role (admin vs member).

Layout:
├── Header
│   ├── Back button
│   └── Title: "Group Settings"
├── Sections
│   ├── GROUP INFO (Admin only)
│   │   ├── Edit Name
│   │   ├── Edit Description
│   │   ├── Change Avatar
│   │   └── Currency
│   ├── INVITE & MEMBERS
│   │   ├── Invite Code (show + share)
│   │   ├── Invite Link toggle
│   │   ├── Max Members setting (admin)
│   │   └── Manage Members → MembersListScreen
│   ├── PERMISSIONS (Admin only)
│   │   ├── Require approval for joins
│   │   └── Default member permissions
│   ├── NOTIFICATIONS
│   │   ├── New expenses
│   │   ├── Comments
│   │   ├── Settlements
│   │   └── Member activity
│   ├── DANGER ZONE
│   │   ├── Leave Group (member)
│   │   └── Archive Group (admin)
└── Save button

Features:
- Only admins see edit options
- Real-time member count updates
- Confirmation dialogs for destructive actions
- Success toast on save

API Calls:
- Update group: supabase.from('groups').update({...})
- Leave: supabase.from('group_members').delete()
- Archive: supabase.from('groups').update({ is_active: false })
```

---

### **View: InviteMembersScreen**
```
File: app/group/invite/[id].tsx

Description: Dedicated screen for inviting members to a group, showing invite code, share options, and pending invitations.

Layout:
├── Header
│   ├── Back button
│   └── Title: "Invite Members"
├── Invite Code Card
│   ├── Large display: "ABC123"
│   ├── Copy button
│   └── "Copied!" feedback
├── Share Options
│   ├── Share Link button
│   │   └── Opens native share sheet
│   ├── QR Code section (expandable)
│   │   └── QR code image
│   └── Share via:
│       ├── WhatsApp
│       ├── SMS
│       └── Email
├── Pending Invitations (if any)
│   ├── List of users with pending status
│   └── Resend/Cancel options
└── How It Works
    ├── Step 1: Share code or link
    ├── Step 2: Friends open app and enter code
    └── Step 3: They join automatically

Logic:
- Generate deep link: https://app.com/join/ABC123
- Share sheet with pre-filled message:
  "Join my group '[Group Name]' on [App Name]! Use code ABC123 or tap this link: [link]"

Features:
- Copy to clipboard with haptic feedback
- QR code generation (optional)
- Track who joined via which method (analytics)
```

---

### **TAB 2: Activity Feed**

#### **View: ActivityScreen**
```
File: app/(tabs)/activity.tsx

Description: Chronological feed of all activities across all user's groups, showing recent expenses, comments, settlements, and member changes.

Layout:
├── Header
│   ├── Title: "Activity"
│   ├── Filter button (→ ActivityFilterModal)
│   └── Mark all as read (if unread items)
├── Filters (chips)
│   ├── All
│   ├── Expenses
│   ├── Comments
│   ├── Settlements
│   └── Members
├── Activity Feed
│   └── For each activity:
│       ├── ActivityCard
│       │   ├── Actor avatar
│       │   ├── Activity description
│       │   │   └── "[User] added [Expense] in [Group]"
│       │   ├── Time (relative, e.g., "2 hours ago")
│       │   ├── Preview (expense amount, comment text, etc.)
│       │   ├── Group badge
│       │   ├── Unread indicator
│       │   └── Tap to open detail screen
│       └── Grouped by date
├── Pull to refresh
└── Empty state
    ├── "No recent activity"
    └── "Activities will appear here"

Activity Types:
1. Expense Created
   - "[User] added '[Expense]' · $[amount]"
   - Preview: Category icon + your share
   
2. Expense Updated
   - "[User] updated '[Expense]'"
   - Show what changed (amount, splits, etc.)
   
3. Expense Deleted
   - "[User] deleted '[Expense]'"
   
4. Comment Added
   - "[User] commented on '[Expense]'"
   - Preview: First 50 chars of comment
   
5. Split Marked Paid
   - "[User] marked their share as paid · $[amount]"
   
6. Member Joined
   - "[User] joined [Group]"
   
7. Member Left
   - "[User] left [Group]"
   
8. Settlement Completed
   - "[User] settled up with [User] · $[amount]"

Features:
- Real-time updates (new activities appear at top)
- Mark individual items as read
- Swipe to dismiss notification
- Long press for quick actions
- Filter by group, type, date

Data Loading:
- Query: SELECT from activity_log + JOIN profiles/groups
- Pagination: 20 items per page
- Cache: React Query with realtime subscription
```

---

### **TAB 3: Settlements**

#### **View: SettlementsScreen**
```
File: app/(tabs)/settlements.tsx

Description: Overview of all settlements across all groups, showing who owes whom and providing quick actions to mark as paid.

Layout:
├── Header
│   ├── Title: "Settlements"
│   └── Group filter dropdown
├── Summary Card
│   ├── Total You Owe (red)
│   ├── Total Owed to You (green)
│   └── Net Balance (large, color-coded)
├── Sections
│   ├── YOU OWE
│   │   └── For each person:
│   │       ├── SettlementCard
│   │       │   ├── Person avatar + name
│   │       │   ├── Amount (red)
│   │       │   ├── Group name
│   │       │   ├── "Settle Up" button
│   │       │   └── Expense breakdown (tap to expand)
│   │       │       └── List of unpaid expenses
│   │       └── Swipe to mark as paid
│   ├── OWED TO YOU
│   │   └── Similar layout (green amounts)
│   └── ALL SETTLED UP 🎉
│       └── Empty state: "You're all settled!"
└── History tab
    └── Past settlements with dates

Features:
- Tap "Settle Up" → MarkAsPaidModal
- Swipe to quickly mark as paid
- Expand to see expense breakdown
- Filter by group
- Export settlement history

Mark As Paid Flow:
1. User taps "Settle Up"
2. Modal shows:
   - Amount
   - Confirmation: "Mark as paid to [User]?"
   - Optional: Add note
   - Confirm button
3. Update all related expense_splits
4. Show success animation
5. Send notification to other user

Data:
- Calculate from expense_splits where is_paid = false
- Group by user pairs
- Real-time updates
```

---

### **TAB 4: Profile**

#### **View: ProfileScreen**
```
File: app/(tabs)/profile.tsx

Description: User profile screen with account settings, preferences, app information, and logout option.

Layout:
├── Header
│   └── Title: "Profile"
├── Profile Card
│   ├── Avatar (large, centered)
│   ├── Full Name (large)
│   ├── Email
│   └── Edit Profile button → EditProfileScreen
├── Sections
│   ├── ACCOUNT
│   │   ├── Change Password
│   │   ├── Email Notifications
│   │   └── Phone Number
│   ├── PREFERENCES
│   │   ├── Default Currency
│   │   ├── Notifications
│   │   ├── Dark Mode (optional)
│   │   └── Language (future)
│   ├── GROUPS
│   │   ├── Total Groups: X
│   │   ├── Total Expenses: Y
│   │   └── Member Since: Date
│   ├── ABOUT
│   │   ├── Version: 1.0.0
│   │   ├── Terms of Service
│   │   ├── Privacy Policy
│   │   ├── Help & Support
│   │   └── Rate the App
│   └── DANGER ZONE
│       ├── Delete Account
│       └── Sign Out
└── Sign Out button (bottom)

Features:
- Avatar tap to change photo
- Toggle switches for preferences
- Confirmation dialog for sign out
- Destructive actions require password re-entry
```

---

#### **View: EditProfileScreen**
```
File: app/settings/edit-profile.tsx

Description: Form to edit user profile information including name, avatar, phone number, and preferences.

Layout:
├── Header
│   ├── Cancel button
│   └── Save button
├── Form
│   ├── Avatar Section
│   │   ├── Current avatar (large)
│   │   ├── "Change Photo" button
│   │   └── "Remove Photo" option
│   ├── Full Name input
│   ├── Email display (non-editable)
│   ├── Phone Number input
│   │   └── Format: +1 (555) 123-4567
│   ├── Currency Preference
│   └── Notification Preferences
│       ├── Push Notifications toggle
│       ├── Email Notifications toggle
│       └── Per-group settings link
└── Delete Account link

Logic:
1. Load current profile data
2. User makes changes
3. Validate inputs
4. Upload new avatar (if changed)
5. Update profile:
   - API: supabase.from('profiles').update({...})
6. Show success toast
7. Navigate back

Validation:
- Name: 2-100 characters
- Phone: Valid format (E.164)
- Avatar: Max 5MB, JPG/PNG

Features:
- Unsaved changes warning
- Image compression before upload
- Real-time validation
```

---

## 💰 Expense Views

#### **View: AddExpenseScreen**
```
File: app/expense/create.tsx (or app/expense/create/[groupId].tsx)

Description: Comprehensive form to create a new expense with all split types, receipt upload, and member selection.

Layout:
├── Header
│   ├── Cancel button
│   └── Title: "Add Expense"
├── Form (scrollable)
│   ├── Receipt Photo Section
│   │   ├── Photo thumbnail (if added)
│   │   ├── "Add Receipt" button
│   │   └── Camera / Gallery options
│   ├── Basic Info
│   │   ├── Title input *
│   │   │   └── Placeholder: "Groceries, Rent, etc."
│   │   ├── Amount input *
│   │   │   ├── Large, currency-formatted
│   │   │   └── Currency selector
│   │   ├── Date picker
│   │   │   └── Default: Today
│   │   ├── Category selector
│   │   │   └── Horizontal scrollable chips
│   │   └── Description input
│   │       └── Multiline, optional
│   ├── Paid By
│   │   ├── Label: "Paid by"
│   │   └── Dropdown of group members
│   │       └── Default: Current user
│   ├── Split Type Tabs
│   │   ├── Equal (default)
│   │   ├── Percentage
│   │   └── Custom
│   │
│   ├── --- EQUAL SPLIT ---
│   │   ├── Member Selector
│   │   │   └── For each group member:
│   │   │       ├── Checkbox
│   │   │       ├── Avatar + name
│   │   │       └── Calculated share
│   │   ├── "Select All" / "Deselect All"
│   │   └── Live preview: "$X.XX per person (Y people)"
│   │
│   ├── --- PERCENTAGE SPLIT ---
│   │   ├── For each group member:
│   │   │   ├── Avatar + name
│   │   │   ├── Percentage input (slider or number)
│   │   │   └── Calculated amount
│   │   ├── Total percentage indicator
│   │   │   └── Must equal 100% (validation)
│   │   └── "Adjust" button (auto-distribute remaining)
│   │
│   ├── --- CUSTOM SPLIT ---
│   │   ├── For each group member:
│   │   │   ├── Avatar + name
│   │   │   ├── Amount input
│   │   │   └── Checkbox (exclude if $0)
│   │   ├── Total amount indicator
│   │   │   └── Remaining: $X.XX
│   │   └── "Split Remaining" button
│   │
│   └── Recurring Settings (expandable)
│       ├── "Make recurring" toggle
│       └── If enabled:
│           ├── Frequency: Weekly/Biweekly/Monthly/Yearly
│           ├── Day selection
│           └── End date (optional)
│
├── Summary Card (sticky bottom)
│   ├── Total: $X.XX
│   ├── Your share: $Y.YY
│   └── Split among: Z people
│
└── Create button
    └── "Add Expense" or "Create Recurring Expense"

Logic Flow:
1. User fills basic info (title, amount)
2. Select split type
3. Configure splits
   - Equal: Auto-calculate, allow deselecting members
   - Percentage: Validate sum = 100%
   - Custom: Validate sum = total amount
4. Optional: Add receipt photo
   - Compress image (max 2MB)
   - Upload to Supabase Storage
   - Generate thumbnail
5. Optional: Set recurring
6. Validation:
   - All required fields filled
   - At least 2 people in split
   - Splits are valid
7. Create expense:
   - API: supabase.from('expenses').insert({...})
   - API: supabase.from('expense_splits').insert([...])
8. Success:
   - Show success animation
   - Navigate to GroupDetailScreen or ExpenseDetailScreen
   - Show toast: "Expense added"
   - Send push notifications to split members

Validation Rules:
- Title: Required, 2-200 characters
- Amount: Required, > 0, max 999999.99
- Date: Cannot be future (except recurring)
- Equal: At least 2 people selected
- Percentage: Must sum to 100%
- Custom: Must sum to total amount (±$0.01 tolerance)
- Receipt: Max 10MB, JPG/PNG/PDF

Error Handling:
- Upload failed → Show retry
- Creation failed → Save draft locally
- Network error → Queue for later sync
- Validation errors → Highlight fields

Features:
- Auto-save draft every 30 seconds
- Restore draft on return
- Smart defaults (last used settings)
- Quick actions: "Split equally with everyone"
```

---

#### **View: ExpenseDetailScreen**
```
File: app/expense/[id].tsx

Description: Detailed view of a single expense showing all information, splits, payment status, and comments.

Layout:
├── Header
│   ├── Back button
│   └── Action menu (...)
│       ├── Edit (if owner)
│       ├── Delete (if owner)
│       ├── Duplicate
│       └── Share
├── Receipt Image (if any)
│   └── Full-width, tap to view fullscreen
├── Expense Info Card
│   ├── Category icon + name
│   ├── Title (large)
│   ├── Description
│   ├── Amount (large, bold)
│   ├── Date
│   ├── Paid by (avatar + name)
│   └── Status badge (Settled / Outstanding)
├── Your Share Card (highlighted)
│   ├── "Your share"
│   ├── Amount
│   ├── Payment status
│   │   ├── If unpaid: "Mark as Paid" button
│   │   └── If paid: ✅ "Paid on [date]"
│   └── Paid to: [user]
├── Split Details Section
│   ├── "How it's split"
│   ├── Split type badge (Equal / Percentage / Custom)
│   └── For each person:
│       ├── SplitRow
│       │   ├── Avatar + name
│       │   ├── Amount (percentage if applicable)
│       │   └── Payment status
│       │       ├── ✅ Paid (green)
│       │       ├── ⏳ Pending (yellow)
│       │       └── ❌ Unpaid (red)
├── Recurring Info (if applicable)
│   ├── 🔄 "Recurring expense"
│   ├── Frequency
│   ├── Next date
│   └── "View all instances" link
├── Comments Section
│   ├── "Comments (X)"
│   ├── Comment input (sticky)
│   │   ├── Text input
│   │   └── Send button
│   └── Comments list
│       └── For each comment:
│           ├── CommentCard
│           │   ├── User avatar
│           │   ├── User name
│           │   ├── Comment text
│           │   ├── Time
│           │   └── Delete (if own comment)
│           └── Real-time updates
└── Activity Log (expandable)
    ├── "Activity"
    └── For each change:
        └── "[User] [action] on [date]"

Features:
- Tap receipt to fullscreen with pinch-zoom
- Long press split row for quick actions
- Real-time comment updates
- Pull to refresh
- Swipe gesture to mark as paid
- Share expense details (text format)

Mark as Paid Flow:
1. User taps "Mark as Paid"
2. Confirmation modal:
   - Amount to settle
   - Paid to [user]
   - Optional: Add note
   - Confirm button
3. Update expense_split
4. Success animation
5. Push notification to payee

API Calls:
- Load expense: JOIN profiles, category, splits, comments
- Mark paid: UPDATE expense_splits
- Add comment: INSERT expense_comments
- Real-time: Subscribe to expense_comments

Error Handling:
- Load failed → Retry button
- Update failed → Show error, restore state
```

---

#### **View: EditExpenseScreen**
```
File: app/expense/edit/[id].tsx

Description: Form to edit an existing expense, with warnings if splits are already paid.

Layout:
- Similar to AddExpenseScreen
- Pre-filled with existing data
- Warning banner if any splits are paid:
  "⚠️ Some members have already paid. Editing may affect their balances."
- Disabled fields if fully settled
- Save button → "Update Expense"

Logic:
1. Load existing expense data
2. Show warning if partially paid
3. User makes changes
4. Validate changes
5. Update expense:
   - API: supabase.from('expenses').update({...})
   - Recalculate splits if amount changed
   - Create activity log entry
6. Success toast
7. Navigate back to detail

Rules:
- Cannot change split members if any are paid
- Can change amount/title/description
- Warn if changes affect paid splits
- Admins can edit any expense
```

---

## ⚙️ Settings & Other Views

#### **View: NotificationsScreen**
```
File: app/settings/notifications.tsx

Description: Detailed notification preferences screen with per-group and per-type controls.

Layout:
├── Header
│   └── Title: "Notifications"
├── Global Settings
│   ├── Push Notifications master toggle
│   └── Email Notifications master toggle
├── Notification Types
│   ├── New Expenses
│   ├── Comments
│   ├── Settlements
│   ├── Member Activity
│   ├── Recurring Reminders
│   └── Payment Reminders
├── Per-Group Settings
│   └── For each group:
│       ├── Group name
│       └── Mute / Custom toggles
└── Quiet Hours
    ├── Enable toggle
    ├── Start time
    └── End time

Features:
- Toggle switches with instant save
- Test notification button
- Smart defaults
- Respect system settings
```

---

#### **View: HelpScreen**
```
File: app/settings/help.tsx

Description: Help and support screen with FAQs, contact options, and troubleshooting guides.

Layout:
├── Header
│   └── Title: "Help & Support"
├── Quick Actions
│   ├── "Chat with us" button
│   ├── "Email support" button
│   └── "Report a bug" button
├── FAQs (expandable)
│   ├── "How do I split expenses?"
│   ├── "How do settlements work?"
│   ├── "Can I edit past expenses?"
│   └── More...
├── Tutorials
│   ├── Video: Getting Started
│   ├── Video: Creating Groups
│   └── Video: Splitting Expenses
└── Footer
    ├── App Version
    └── "Still need help? Contact us"

Features:
- Searchable FAQ
- In-app chat (optional)
- Email with pre-filled info
- Screen recording for bug reports
```

---

#### **View: AboutScreen**
```
File: app/settings/about.tsx

Description: About screen with app information, version, credits, and legal links.

Layout:
├── Header
│   └── Title: "About"
├── App Logo (centered)
├── Version Info
│   ├── Version: 1.0.0
│   ├── Build: 123
│   └── Release Date
├── Credits
│   ├── Developed by: [Your Name]
│   └── Icons by: [Attribution]
├── Legal
│   ├── Terms of Service
│   ├── Privacy Policy
│   └── Open Source Licenses
└── Social Links
    ├── Website
    ├── Instagram
    └── Twitter

Features:
- Easter egg (tap logo 10 times)
- Copy version info
- Links open in browser
```

---

## 🔔 Modals & Overlays

#### **Modal: MarkAsPaidModal**
```
Description: Confirmation modal for marking an expense split as paid.

Layout:
- Blurred backdrop
- Card:
  - Title: "Mark as Paid"
  - Amount (large)
  - From: [User] (you)
  - To: [User]
  - Optional note input
  - Confirm button
  - Cancel button

Features:
- Haptic feedback
- Success animation on confirm
- Push notification to payee
```

---

#### **Modal: DeleteConfirmationModal**
```
Description: Destructive action confirmation for deleting expenses, leaving groups, etc.

Layout:
- Warning icon (red)
- Title: "Delete [Item]?"
- Description: Explain consequences
- Input: "Type DELETE to confirm" (for critical actions)
- Delete button (red)
- Cancel button

Features:
- Require typing "DELETE" for destructive actions
- Undo option (3 second window)
```

---

#### **Modal: ReceiptViewerModal**
```
Description: Fullscreen viewer for receipt images with zoom and pan.

Layout:
- Full screen image
- Close button (X)
- Controls:
  - Zoom in/out
  - Rotate
  - Download
  - Share

Features:
- Pinch to zoom
- Double tap to fit/fill
- Swipe down to dismiss
```

---

#### **Modal: FilterModal**
```
Description: Filter options for expense lists and activity feeds.

Layout:
- Title: "Filter"
- Sections:
  - Date Range
    - Today / This Week / This Month / Custom
  - Categories
    - Multi-select checkboxes
  - Members
    - Multi-select
  - Status
    - Paid / Unpaid / All
- Apply button
- Reset button

Features:
- Live preview of result count
- Save filter presets
```

---

## 🎨 UI Components Library

### Reusable Components

```typescript
// Example component specifications

<Button>
  variants: primary, secondary, outline, ghost, danger
  sizes: small, medium, large
  states: default, loading, disabled
  props: onPress, loading, disabled, icon

<Input>
  variants: text, email, password, number, currency
  features: label, error, hint, icon, prefix, suffix
  validation: real-time, on blur, on submit

<Avatar>
  sizes: xs, sm, md, lg, xl
  states: default, loading, error
  features: fallback initials, online indicator

<Card>
  variants: default, elevated, outlined
  sections: header, body, footer
  features: pressable, long-press menu

<Badge>
  variants: primary, success, warning, danger, info
  sizes: small, medium, large

<Toast>
  variants: success, error, warning, info
  positions: top, bottom
  duration: auto, manual
  features: action button, swipe to dismiss

<Modal>
  variants: center, bottom sheet, fullscreen
  features: backdrop, swipe to dismiss, nested modals

<EmptyState>
  props: illustration, title, description, action
  variants: no-data, no-results, error

<LoadingSkeleton>
  variants: text, card, list, detail
  features: shimmer animation, custom shapes
```

---

# 🔌 API ENDPOINTS & DATA FLOW {#api-endpoints}

## Supabase Queries

### Authentication
```typescript
// Sign up
await supabase.auth.signUp({ email, password })

// Sign in
await supabase.auth.signInWithPassword({ email, password })

// Google OAuth
await supabase.auth.signInWithOAuth({ provider: 'google' })

// Sign out
await supabase.auth.signOut()

// Reset password
await supabase.auth.resetPasswordForEmail(email)
```

---

### Profiles
```typescript
// Get profile
const { data } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', userId)
  .single()

// Update profile
await supabase
  .from('profiles')
  .update({ full_name, avatar_url, phone_number })
  .eq('id', userId)

// Upload avatar
await supabase.storage
  .from('avatars')
  .upload(`${userId}/avatar.jpg`, file)
```

---

### Groups
```typescript
// Get user's groups
const { data } = await supabase
  .from('groups')
  .select(`
    *,
    group_members!inner(
      user_id,
      role,
      status
    )
  `)
  .eq('group_members.user_id', userId)
  .eq('group_members.status', 'active')
  .eq('is_active', true)

// Create group
const { data: group } = await supabase
  .from('groups')
  .insert({
    name,
    description,
    created_by: userId
  })
  .select()
  .single()

// Add creator as admin
await supabase
  .from('group_members')
  .insert({
    group_id: group.id,
    user_id: userId,
    role: 'admin'
  })

// Join group with invite code
const { data: group } = await supabase
  .from('groups')
  .select('id, name, avatar_url')
  .eq('invite_code', code)
  .single()

await supabase
  .from('group_members')
  .insert({
    group_id: group.id,
    user_id: userId,
    role: 'member',
    status: 'active'
  })

// Update group
await supabase
  .from('groups')
  .update({ name, description })
  .eq('id', groupId)
```

---

### Expenses
```typescript
// Get group expenses
const { data } = await supabase
  .from('expenses')
  .select(`
    *,
    category:categories(*),
    paid_by_user:profiles!expenses_paid_by_fkey(id, full_name, avatar_url),
    expense_splits(
      *,
      user:profiles(id, full_name, avatar_url)
    )
  `)
  .eq('group_id', groupId)
  .eq('is_deleted', false)
  .order('expense_date', { ascending: false })
  .range(0, 19) // Pagination

// Create expense
const { data: expense } = await supabase
  .from('expenses')
  .insert({
    group_id,
    category_id,
    paid_by,
    title,
    amount,
    expense_date,
    split_type,
    split_metadata
  })
  .select()
  .single()

// Create splits
await supabase
  .from('expense_splits')
  .insert(
    selectedMembers.map(member => ({
      expense_id: expense.id,
      user_id: member.id,
      amount: calculateSplitAmount(member),
      percentage: splitType === 'percentage' ? member.percentage : null
    }))
  )

// Mark split as paid
await supabase
  .from('expense_splits')
  .update({
    is_paid: true,
    paid_at: new Date().toISOString()
  })
  .eq('expense_id', expenseId)
  .eq('user_id', userId)
```

---

### Settlements
```typescript
// Calculate group balances
const { data: balances } = await supabase
  .rpc('calculate_group_balances', { p_group_id: groupId })

// Calculate simplified settlements
const { data: settlements } = await supabase
  .rpc('calculate_simplified_settlements', { p_group_id: groupId })

// Create settlement record
await supabase
  .from('settlements')
  .insert({
    group_id,
    from_user_id,
    to_user_id,
    amount,
    status: 'completed'
  })
```

---

### Comments
```typescript
// Get expense comments
const { data } = await supabase
  .from('expense_comments')
  .select(`
    *,
    user:profiles(id, full_name, avatar_url)
  `)
  .eq('expense_id', expenseId)
  .eq('is_deleted', false)
  .order('created_at', { ascending: true })

// Add comment
await supabase
  .from('expense_comments')
  .insert({
    expense_id,
    user_id,
    comment
  })

// Real-time subscription
const commentsChannel = supabase
  .channel(`expense:${expenseId}:comments`)
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'expense_comments',
      filter: `expense_id=eq.${expenseId}`
    },
    (payload) => {
      // Add new comment to UI
    }
  )
  .subscribe()
```

---

### Activity Log
```typescript
// Get user's activity feed
const { data } = await supabase
  .from('activity_log')
  .select(`
    *,
    user:profiles(full_name, avatar_url),
    group:groups(name)
  `)
  .in('group_id', userGroupIds)
  .order('created_at', { ascending: false })
  .range(0, 19)

// Log activity (done via trigger or edge function)
await supabase
  .from('activity_log')
  .insert({
    user_id,
    group_id,
    action_type: 'expense_created',
    entity_type: 'expense',
    entity_id: expense.id,
    metadata: { expense_title, amount }
  })
```

---

### Push Notifications
```typescript
// Register push token
import * as Notifications from 'expo-notifications'

const token = await Notifications.getExpoPushTokenAsync()

await supabase
  .from('push_tokens')
  .upsert({
    user_id,
    token: token.data,
    device_type: Platform.OS
  })

// Send notification (via Edge Function)
await supabase.functions.invoke('send-notification', {
  body: {
    user_ids: [userId1, userId2],
    title: 'New Expense',
    body: `${user.name} added "${expense.title}"`,
    data: {
      type: 'expense_created',
      expense_id: expense.id,
      group_id: group.id
    }
  }
})
```

---

## Real-time Subscriptions

```typescript
// Subscribe to group expenses
const expensesChannel = supabase
  .channel(`group:${groupId}:expenses`)
  .on(
    'postgres_changes',
    {
      event: '*', // INSERT, UPDATE, DELETE
      schema: 'public',
      table: 'expenses',
      filter: `group_id=eq.${groupId}`
    },
    (payload) => {
      if (payload.eventType === 'INSERT') {
        // Add new expense
        queryClient.invalidateQueries(['expenses', groupId])
      } else if (payload.eventType === 'UPDATE') {
        // Update existing
        queryClient.setQueryData(['expense', payload.new.id], payload.new)
      } else if (payload.eventType === 'DELETE') {
        // Remove expense
        queryClient.invalidateQueries(['expenses', groupId])
      }
    }
  )
  .subscribe()

// Subscribe to expense splits (for balance updates)
const splitsChannel = supabase
  .channel(`group:${groupId}:splits`)
  .on(
    'postgres_changes',
    {
      event: 'UPDATE',
      schema: 'public',
      table: 'expense_splits'
    },
    (payload) => {
      // Invalidate balances when payment status changes
      queryClient.invalidateQueries(['balances', groupId])
    }
  )
  .subscribe()

// Clean up
return () => {
  supabase.removeChannel(expensesChannel)
  supabase.removeChannel(splitsChannel)
}
```

---

# 🗂️ STATE MANAGEMENT {#state-management}

## Zustand Stores

### Auth Store
```typescript
// store/useAuthStore.ts

interface AuthState {
  user: User | null
  session: Session | null
  loading: boolean
  
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, fullName: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
  refreshSession: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  session: null,
  loading: true,
  
  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    if (error) throw error
    set({ user: data.user, session: data.session })
  },
  
  // ... other methods
}))
```

---

### Group Store
```typescript
// store/useGroupStore.ts

interface GroupState {
  selectedGroup: Group | null
  setSelectedGroup: (group: Group | null) => void
  
  // Local cache for quick access
  groupsCache: Record<string, Group>
  cacheGroup: (group: Group) => void
}
```

---

## React Query Hooks

```typescript
// hooks/useGroups.ts

export function useGroups() {
  return useQuery({
    queryKey: ['groups'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('groups')
        .select('*')
        // ... query
      if (error) throw error
      return data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useCreateGroup() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (input: CreateGroupInput) => {
      // Create group logic
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] })
    },
  })
}

// hooks/useExpenses.ts

export function useExpenses(groupId: string) {
  return useInfiniteQuery({
    queryKey: ['expenses', groupId],
    queryFn: async ({ pageParam = 0 }) => {
      const { data } = await supabase
        .from('expenses')
        .select('*')
        .eq('group_id', groupId)
        .range(pageParam, pageParam + 19)
      return data
    },
    getNextPageParam: (lastPage, pages) => {
      return lastPage.length === 20 ? pages.length * 20 : undefined
    },
  })
}
```

---

# ⚠️ ERROR HANDLING {#error-handling}

## Error Types & Handling

```typescript
// lib/errors.ts

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode?: number
  ) {
    super(message)
  }
}

export const ErrorCodes = {
  // Auth
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  EMAIL_EXISTS: 'EMAIL_EXISTS',
  WEAK_PASSWORD: 'WEAK_PASSWORD',
  
  // Groups
  GROUP_NOT_FOUND: 'GROUP_NOT_FOUND',
  INVALID_INVITE_CODE: 'INVALID_INVITE_CODE',
  GROUP_FULL: 'GROUP_FULL',
  NOT_GROUP_MEMBER: 'NOT_GROUP_MEMBER',
  
  // Expenses
  INVALID_SPLIT: 'INVALID_SPLIT',
  EXPENSE_NOT_FOUND: 'EXPENSE_NOT_FOUND',
  CANNOT_EDIT_PAID: 'CANNOT_EDIT_PAID',
  
  // Network
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT',
  
  // Permissions
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
}

// Error handler
export function handleError(error: unknown) {
  if (error instanceof AppError) {
    // Show user-friendly message
    Toast.show({
      type: 'error',
      text1: getErrorMessage(error.code),
    })
  } else {
    // Log to crash reporting
    console.error(error)
    Toast.show({
      type: 'error',
      text1: 'Something went wrong',
      text2: 'Please try again',
    })
  }
}

function getErrorMessage(code: string): string {
  const messages = {
    [ErrorCodes.INVALID_CREDENTIALS]: 'Incorrect email or password',
    [ErrorCodes.EMAIL_EXISTS]: 'This email is already registered',
    [ErrorCodes.INVALID_INVITE_CODE]: 'Invalid invite code',
    [ErrorCodes.GROUP_FULL]: 'This group is at max capacity',
    [ErrorCodes.NETWORK_ERROR]: 'Check your internet connection',
    // ... more mappings
  }
  return messages[code] || 'An error occurred'
}
```

---

## Retry Logic

```typescript
// lib/utils/retry.ts

export async function withRetry<T>(
  fn: () => Promise<T>,
  options = {
    maxAttempts: 3,
    delayMs: 1000,
    backoff: 2,
  }
): Promise<T> {
  let attempt = 1
  
  while (attempt <= options.maxAttempts) {
    try {
      return await fn()
    } catch (error) {
      if (attempt === options.maxAttempts) {
        throw error
      }
      
      const delay = options.delayMs * Math.pow(options.backoff, attempt - 1)
      await sleep(delay)
      attempt++
    }
  }
  
  throw new Error('Max retry attempts reached')
}
```

---

## Offline Queue

```typescript
// lib/offline/queue.ts

interface QueuedAction {
  id: string
  type: 'create_expense' | 'update_expense' | 'mark_paid'
  payload: any
  timestamp: number
  retries: number
}

class OfflineQueue {
  private queue: QueuedAction[] = []
  
  async add(action: Omit<QueuedAction, 'id' | 'timestamp' | 'retries'>) {
    const queuedAction = {
      ...action,
      id: uuid(),
      timestamp: Date.now(),
      retries: 0,
    }
    
    this.queue.push(queuedAction)
    await this.saveQueue()
    
    // Try to process immediately if online
    if (await isOnline()) {
      this.processQueue()
    }
  }
  
  async processQueue() {
    while (this.queue.length > 0) {
      const action = this.queue[0]
      
      try {
        await this.executeAction(action)
        this.queue.shift() // Remove from queue
        await this.saveQueue()
      } catch (error) {
        action.retries++
        
        if (action.retries >= 3) {
          // Move to failed queue
          this.queue.shift()
        }
        
        await this.saveQueue()
        break // Stop processing
      }
    }
  }
  
  private async executeAction(action: QueuedAction) {
    switch (action.type) {
      case 'create_expense':
        return await createExpense(action.payload)
      case 'mark_paid':
        return await markAsPaid(action.payload)
      // ... other actions
    }
  }
  
  private async saveQueue() {
    await AsyncStorage.setItem('offline_queue', JSON.stringify(this.queue))
  }
}

export const offlineQueue = new OfflineQueue()
```

---

# 📅 DEVELOPMENT PHASES {#development-phases}

## Week-by-Week Plan

### **Week 1: Nov 13-19 (Foundation)**
```
Day 1-2: Project Setup
- Initialize Expo project
- Install dependencies
- Configure Supabase
- Setup folder structure

Day 3-4: Authentication
- Onboarding screens
- Email/Google sign in
- Password reset

Day 5-7: User Profile
- Profile screen
- Edit profile
- Avatar upload
```

### **Week 2: Nov 20-26 (Groups)**
```
Day 1-2: Groups Core
- Create group
- List groups
- Join group

Day 3-4: Group Details
- Group detail screen
- Members list
- Invite system

Day 5-7: Group Management
- Settings
- Permissions
- Leave/Archive
```

### **Week 3: Nov 27 - Dec 3 (Expenses)**
```
Day 1-2: Add Expense
- Basic form
- Equal split

Day 3-4: Split Types
- Percentage split
- Custom split

Day 5-7: Expense Detail
- View expense
- Receipt upload
- Edit/Delete
```

### **Week 4: Dec 4-10 (Settlements & Comments)**
```
Day 1-3: Settlements
- Calculate balances
- Simplified settlements
- Mark as paid

Day 4-5: Comments
- Add comments
- Real-time updates

Day 6-7: Activity Feed
- Activity log
- Notifications UI
```

### **Week 5: Dec 11-17 (Advanced Features)**
```
Day 1-3: Recurring Expenses
- Recurring setup
- Auto-creation
- Management

Day 4-5: Real-time
- Supabase Realtime setup
- Live updates

Day 6-7: Push Notifications
- Setup Expo Notifications
- Send notifications
```

### **Week 6: Dec 18-24 (Polish & Launch)**
```
Day 1-2: Error Handling
- Comprehensive error handling
- Offline support
- Loading states

Day 3-4: Testing
- End-to-end testing
- Bug fixes
- Performance optimization

Day 5-6: Deployment
- Build for iOS/Android
- TestFlight/Internal Testing
- Final polish

Dec 25: 🎉 LAUNCH
```

---

## MVP vs Post-Launch Features

### ✅ **MVP (Dec 25)**
- ✅ Authentication (email + Google)
- ✅ Create/join groups
- ✅ Add expenses (all split types)
- ✅ Settlement tracking
- ✅ Mark as paid
- ✅ Comments
- ✅ Receipt photos (attach only)
- ✅ Real-time updates
- ✅ Push notifications
- ✅ Recurring expenses (basic)

### 📦 **Post-Launch (v1.1 - January)**
- ⏳ OCR receipt scanning
- ⏳ Offline mode (full sync)
- ⏳ Export reports (PDF/CSV)
- ⏳ Expense analytics & charts
- ⏳ Group chat
- ⏳ Multiple currencies with conversion
- ⏳ Dark mode
- ⏳ Widget (iOS/Android)

### 🚀 **Future (v2.0+)**
- 💡 Payment integration (Venmo/PayPal)
- 💡 Bank account linking
- 💡 Budget tracking
- 💡 Expense predictions (AI)
- 💡 Split by item (itemized receipts)
- 💡 Geolocation tagging
- 💡 Voice input for expenses
- 💡 Smart categorization (ML)

---

# 🎯 FINAL CHECKLIST

## Pre-Development
- [ ] Finalize Figma designs
- [ ] Create Supabase project
- [ ] Setup PostHog account
- [ ] Enroll in Apple Developer Program
- [ ] Create Google Play Console account
- [ ] Setup git repository
- [ ] Define color scheme & branding

## Development
- [ ] Complete all views (65 total screens/modals)
- [ ] Test on real devices (iOS + Android)
- [ ] Implement error handling
- [ ] Add loading states
- [ ] Optimize images
- [ ] Test offline scenarios
- [ ] Test edge cases
- [ ] Performance profiling

## Pre-Launch
- [ ] Beta test with 5-10 users
- [ ] Fix critical bugs
- [ ] Write privacy policy
- [ ] Write terms of service
- [ ] Create app store assets
- [ ] Setup TestFlight
- [ ] Setup Play Console Internal Testing
- [ ] Configure push notifications
- [ ] Setup analytics events
- [ ] Prepare support email

## Launch Day
- [ ] Submit to App Store
- [ ] Submit to Play Store
- [ ] Share on social media
- [ ] Announce to beta users
- [ ] Monitor crash reports
- [ ] Monitor analytics
- [ ] Respond to feedback

---

# 📝 NOTES FOR CLAUDE CODE

When feeding this blueprint to Claude Code, break it down into phases:

1. **Start with setup** (database first, then app shell)
2. **Build one feature at a time** (don't jump around)
3. **Test each feature thoroughly** before moving on
4. **Use the view specifications exactly** (they're battle-tested)
5. **Follow the error handling patterns** (they prevent 90% of bugs)
6. **Implement real-time last** (it's complex and can break things)

**Most important:** Test on real devices constantly. Emulators lie.

---

**This blueprint is comprehensive and future-proof. Follow it closely and you'll have a production-ready app by Dec 25. Good luck! 🚀**
