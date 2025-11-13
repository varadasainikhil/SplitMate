# 🚀 SplitMate - Step-by-Step Build Plan
## Small Bite-Sized Tasks for Cursor AI

**Purpose:** Feed these steps one at a time to Cursor to build the app incrementally.  
**Reference:** Follow MVP-blueprint.md for architecture and ALL-FIGMA-PROMPTS-COMPLETE.md for UI design.

---

## 📋 TABLE OF CONTENTS

1. [Phase 1: Project Setup & Foundation](#phase-1-project-setup--foundation)
2. [Phase 2: Authentication & Onboarding](#phase-2-authentication--onboarding)
3. [Phase 3: User Profile](#phase-3-user-profile)
4. [Phase 4: Groups Core](#phase-4-groups-core)
5. [Phase 5: Group Details & Management](#phase-5-group-details--management)
6. [Phase 6: Expenses Core](#phase-6-expenses-core)
7. [Phase 7: Expense Splits](#phase-7-expense-splits)
8. [Phase 8: Expense Detail & Management](#phase-8-expense-detail--management)
9. [Phase 9: Settlements & Balances](#phase-9-settlements--balances)
10. [Phase 10: Comments & Activity](#phase-10-comments--activity)
11. [Phase 11: Real-time Updates](#phase-11-real-time-updates)
12. [Phase 12: Recurring Expenses](#phase-12-recurring-expenses)
13. [Phase 13: Push Notifications](#phase-13-push-notifications)
14. [Phase 14: Polish & Launch](#phase-14-polish--launch)

---

# PHASE 1: PROJECT SETUP & FOUNDATION

## Step 1.1: Initialize Expo Project
**Task:** Create a new Expo project with TypeScript template.

**Commands:**
```bash
npx create-expo-app@latest SplitMate --template blank-typescript
cd SplitMate
```

**Expected Result:** Basic Expo project structure with TypeScript configured.

---

## Step 1.2: Install Core Dependencies
**Task:** Install all required dependencies from MVP-blueprint.md.

**Commands:**
```bash
npm install expo-router@^3.5.0 nativewind@^4.0.0 tailwindcss@^3.4.0
npm install @supabase/supabase-js@^2.39.0 @tanstack/react-query@^5.0.0 zustand@^4.5.0
npm install react-hook-form@^7.50.0 zod@^3.22.0 date-fns@^3.0.0
npm install expo-image-picker@^15.0.0 expo-image-manipulator@^12.0.0
npm install expo-notifications@^0.28.0 expo-secure-store@^13.0.0 expo-constants@^16.0.0
npm install react-native-reanimated@^3.8.0 react-native-gesture-handler@^2.16.0
npm install posthog-react-native@^3.0.0
```

**Expected Result:** All dependencies installed in package.json.

---

## Step 1.3: Configure NativeWind (Tailwind CSS)
**Task:** Setup NativeWind v4 for styling.

**Files to create/modify:**
- `tailwind.config.js` - Tailwind configuration
- `nativewind-env.d.ts` - TypeScript definitions
- `app.json` - Add NativeWind plugin

**Reference:** NativeWind v4 documentation for Expo setup.

**Expected Result:** Tailwind CSS working in React Native components.

---

## Step 1.4: Setup Expo Router File Structure
**Task:** Create folder structure for Expo Router navigation.

**Folders to create:**
```
app/
├── (onboarding)/
├── (auth)/
├── (first-time)/
├── (tabs)/
├── group/
├── expense/
└── settings/
```

**Files to create:**
- `app/_layout.tsx` - Root layout with providers
- `app/index.tsx` - Entry point (redirects based on auth state)

**Expected Result:** File-based routing structure ready.

---

## Step 1.5: Create Environment Variables Setup
**Task:** Setup environment variables for Supabase and PostHog.

**Files to create:**
- `.env.example` - Template with placeholder values
- `.env` - Actual values (gitignored)
- `lib/env.ts` - Environment variable loader using expo-constants

**Variables needed:**
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_POSTHOG_API_KEY`
- `EXPO_PUBLIC_POSTHOG_HOST`

**Expected Result:** Environment variables accessible via `lib/env.ts`.

---

## Step 1.6: Initialize Supabase Client
**Task:** Create Supabase client singleton.

**File:** `lib/supabase.ts`

**Code structure:**
```typescript
import { createClient } from '@supabase/supabase-js'
import { env } from './env'

export const supabase = createClient(
  env.EXPO_PUBLIC_SUPABASE_URL,
  env.EXPO_PUBLIC_SUPABASE_ANON_KEY
)
```

**Expected Result:** Supabase client ready to use throughout app.

---

## Step 1.7: Setup React Query Provider
**Task:** Configure React Query with proper defaults.

**File:** `app/_layout.tsx` (add QueryClientProvider)

**Configuration:**
- Default staleTime: 5 minutes
- Default cacheTime: 10 minutes
- Retry: 3 attempts with exponential backoff

**Expected Result:** React Query provider wrapping the app.

---

## Step 1.8: Create Base UI Components - Button
**Task:** Create reusable Button component following Figma design system.

**File:** `components/ui/Button.tsx`

**Variants needed:**
- Primary (emerald green #10B981)
- Secondary (outline)
- Ghost (text only)
- Destructive (red)

**Sizes:** Small (36px), Medium (44px), Large (52px)

**States:** Default, Loading, Disabled

**Reference:** View 31 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Button component with all variants working.

---

## Step 1.9: Create Base UI Components - Input
**Task:** Create reusable Input component.

**File:** `components/ui/Input.tsx`

**Features:**
- Label support
- Error messages
- Icons (left/right)
- Password show/hide toggle
- Currency formatting

**States:** Default, Focused, Error, Disabled

**Reference:** View 33 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Input component ready for forms.

---

## Step 1.10: Create Base UI Components - Card
**Task:** Create reusable Card component.

**File:** `components/ui/Card.tsx`

**Variants:**
- Basic (white bg, shadow)
- Elevated (stronger shadow)
- Interactive (pressable)

**Reference:** View 32 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Card component for displaying content.

---

## Step 1.11: Create Base UI Components - Avatar
**Task:** Create Avatar component with fallback initials.

**File:** `components/ui/Avatar.tsx`

**Features:**
- Multiple sizes (XS to XXL)
- Fallback initials with colored background
- Image loading states
- Online status indicator (optional)

**Reference:** View 34 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Avatar component displaying user images or initials.

---

## Step 1.12: Create Base UI Components - Badge
**Task:** Create Badge/Tag component.

**File:** `components/ui/Badge.tsx`

**Variants:**
- Status badges (Paid, Unpaid, Pending)
- Role badges (Admin, Member)
- Amount badges (color-coded)
- Count badges (notifications)

**Reference:** View 35 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Badge component for status indicators.

---

## Step 1.13: Create Loading States Components
**Task:** Create loading spinners and skeleton loaders.

**Files:**
- `components/ui/Spinner.tsx` - Circular spinner
- `components/ui/Skeleton.tsx` - Skeleton loader for cards/lists

**Reference:** View 36 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Loading states for async operations.

---

## Step 1.14: Create Empty State Component
**Task:** Create reusable EmptyState component.

**File:** `components/ui/EmptyState.tsx`

**Props:**
- Icon
- Title
- Description
- Action button (optional)

**Reference:** View 37 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** EmptyState component for empty lists.

---

## Step 1.15: Create Toast/Notification System
**Task:** Setup toast notification system.

**File:** `components/ui/Toast.tsx` or use `react-native-toast-message`

**Variants:** Success, Error, Warning, Info

**Expected Result:** Toast notifications working app-wide.

---

## Step 1.16: Create Auth Store (Zustand)
**Task:** Setup authentication state management.

**File:** `store/useAuthStore.ts`

**State:**
- user: User | null
- session: Session | null
- loading: boolean

**Actions:**
- signIn()
- signUp()
- signOut()
- refreshSession()

**Expected Result:** Auth store managing user authentication state.

---

## Step 1.17: Create Root Layout with Providers
**Task:** Complete root layout with all providers.

**File:** `app/_layout.tsx`

**Providers needed:**
- QueryClientProvider (React Query)
- AuthProvider (custom context or Zustand)
- SafeAreaProvider
- GestureHandlerRootView

**Expected Result:** App wrapped with all necessary providers.

---

## Step 1.18: Create App Entry Point with Auth Check
**Task:** Create index.tsx that checks auth state and redirects.

**File:** `app/index.tsx`

**Logic:**
- Check if user is authenticated
- Check if onboarding completed
- Redirect to appropriate screen

**Expected Result:** App routing based on authentication state.

---

# PHASE 2: AUTHENTICATION & ONBOARDING

## Step 2.1: Create Onboarding Slide 1 (Welcome)
**Task:** Build first onboarding screen.

**File:** `app/(onboarding)/slide-1.tsx`

**UI Elements:**
- App icon centered (100px, emerald green)
- Headline: "Split Expenses, Share Fairly"
- Subheadline: "Manage shared expenses with roommates"
- Abstract illustration
- Progress indicator: "1/3"
- Continue button
- Skip button

**Reference:** View 1 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** First onboarding slide matching Figma design.

---

## Step 2.2: Create Onboarding Slide 2 (Features)
**Task:** Build second onboarding screen with feature cards.

**File:** `app/(onboarding)/slide-2.tsx`

**UI Elements:**
- Headline: "Everything You Need"
- Three feature cards:
  1. Split any way (equal, percentage, custom)
  2. Track settlements
  3. Stay updated (notifications)
- Progress: "2/3"
- Back/Skip/Continue buttons

**Reference:** View 2 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Feature showcase slide complete.

---

## Step 2.3: Create Onboarding Slide 3 (Get Started)
**Task:** Build final onboarding screen.

**File:** `app/(onboarding)/slide-3.tsx`

**UI Elements:**
- Headline: "Ready to Get Started?"
- Subheadline: "Create your first group in seconds"
- Illustration
- "Get Started" button
- "Learn More" link
- Footer: Terms & Privacy
- Progress: "3/3"

**Reference:** View 3 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Final onboarding slide with CTA.

---

## Step 2.4: Create Onboarding Carousel Navigation
**Task:** Connect onboarding slides with swipe navigation.

**File:** `app/(onboarding)/_layout.tsx` or use FlatList with pagination

**Features:**
- Swipe between slides
- Dot indicators
- Skip functionality
- Save onboarding_completed on completion

**Expected Result:** Smooth onboarding flow with navigation.

---

## Step 2.5: Create Email or Google Sign In Screen
**Task:** Build initial authentication screen.

**File:** `app/(auth)/email-or-google.tsx`

**UI Elements:**
- App logo
- Headline: "Welcome to RoomMate"
- Email input field
- Continue button
- "OR" divider
- Google sign-in button
- Footer: Terms & Privacy

**Logic:**
- Check if email exists in database
- Navigate to password screen if exists
- Navigate to signup screen if new

**Reference:** View 4 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Email/Google authentication screen working.

---

## Step 2.6: Integrate Supabase Email Auth
**Task:** Connect email authentication to Supabase.

**File:** `lib/auth.ts` or in auth store

**Functions:**
- checkEmailExists(email)
- signInWithEmail(email, password)
- signUpWithEmail(email, password, fullName)

**Expected Result:** Email authentication working with Supabase.

---

## Step 2.7: Integrate Google OAuth
**Task:** Setup Google sign-in with Supabase.

**File:** Update `lib/auth.ts`

**Configuration:**
- OAuth redirect URL
- Handle OAuth callback
- Create profile if new user

**Expected Result:** Google sign-in working.

---

## Step 2.8: Create Password Screen
**Task:** Build password entry screen for existing users.

**File:** `app/(auth)/password.tsx`

**UI Elements:**
- Back button
- Email display chip (non-editable)
- Password input with show/hide toggle
- "Forgot password?" link
- Sign In button
- Footer: "Don't have an account? Sign up"

**Reference:** View 5 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Password screen with validation.

---

## Step 2.9: Create Sign Up Screen
**Task:** Build registration form.

**File:** `app/(auth)/signup.tsx`

**UI Elements:**
- Back button
- Email display chip
- Full Name input
- Password input with strength indicator
- Confirm Password input
- Sign Up button
- Footer: "Already have an account? Sign in"

**Validation:**
- Full name: 2-100 characters
- Password: min 8 chars, letter + number
- Confirm password: must match

**Reference:** View 6 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Sign up form with validation working.

---

## Step 2.10: Create Forgot Password Screen
**Task:** Build password reset flow.

**File:** `app/(auth)/forgot-password.tsx`

**States:**
1. Initial: Email input + Send button
2. Success: Checkmark + "Check your email" message

**Features:**
- Pre-fill email if from password screen
- Resend link with cooldown
- Success state with instructions

**Reference:** View 7 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Password reset flow complete.

---

## Step 2.11: Create First-Time Welcome Screen
**Task:** Build welcome screen after signup.

**File:** `app/(first-time)/welcome.tsx`

**UI Elements:**
- Confetti animation (optional)
- Headline: "Welcome, [Name]!"
- Subheadline: "Let's create your first group"
- Illustration
- "Create Your First Group" button
- "Skip for now" link

**Reference:** View 8 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Welcome screen for new users.

---

## Step 2.12: Setup Secure Token Storage
**Task:** Store auth tokens securely using Expo SecureStore.

**File:** `lib/storage.ts`

**Functions:**
- saveAuthToken(token)
- getAuthToken()
- removeAuthToken()

**Expected Result:** Tokens stored securely and persist across app restarts.

---

## Step 2.13: Create Auth Navigation Guard
**Task:** Protect routes based on authentication state.

**File:** Update `app/_layout.tsx` or create `components/AuthGuard.tsx`

**Logic:**
- Redirect to auth if not logged in
- Redirect to onboarding if not completed
- Redirect to first-time flow if new user

**Expected Result:** Protected routes working correctly.

---

# PHASE 3: USER PROFILE

## Step 3.1: Create Profile Screen Layout
**Task:** Build profile screen structure.

**File:** `app/(tabs)/profile.tsx`

**Sections:**
- Profile card (avatar, name, email)
- Account settings
- Preferences
- About
- Danger zone

**Reference:** View 12 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Profile screen layout complete.

---

## Step 3.2: Create Profile API Hooks
**Task:** Create React Query hooks for profile data.

**File:** `hooks/useProfile.ts`

**Hooks:**
- useProfile() - Get current user profile
- useUpdateProfile() - Update profile mutation

**Expected Result:** Profile data fetching and updating working.

---

## Step 3.3: Implement Avatar Upload
**Task:** Add avatar upload functionality.

**File:** Update profile screen or create `components/AvatarUpload.tsx`

**Features:**
- Image picker (camera/gallery)
- Image compression
- Upload to Supabase Storage (avatars bucket)
- Update profile with avatar URL

**Expected Result:** Users can upload and change their avatar.

---

## Step 3.4: Create Edit Profile Screen
**Task:** Build profile editing form.

**File:** `app/settings/edit-profile.tsx`

**Fields:**
- Avatar (change/remove)
- Full Name
- Email (display only)
- Phone Number
- Currency Preference
- Notification Preferences

**Validation:**
- Name: 2-100 characters
- Phone: Valid format

**Reference:** EditProfileScreen from rommate-expenses-blueprint.md

**Expected Result:** Profile editing working.

---

## Step 3.5: Create Profile Settings Sections
**Task:** Add all settings sections to profile screen.

**Sections:**
- Change Password
- Phone Number
- Default Currency
- Notifications toggle
- Terms of Service
- Privacy Policy
- Help & Support
- Version info
- Sign Out

**Expected Result:** All profile settings accessible.

---

## Step 3.6: Implement Sign Out Functionality
**Task:** Add sign out with confirmation.

**Logic:**
- Show confirmation dialog
- Clear auth tokens
- Clear local storage
- Redirect to auth screen

**Expected Result:** Sign out working with proper cleanup.

---

# PHASE 4: GROUPS CORE

## Step 4.1: Create Home Screen (Groups List)
**Task:** Build main groups list screen.

**File:** `app/(tabs)/index.tsx`

**UI Elements:**
- Header (logo, notifications, avatar)
- Search bar
- Groups list (GroupCard components)
- Floating Action Button (Create Group)
- Empty state if no groups

**Reference:** View 9 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Home screen displaying user's groups.

---

## Step 4.2: Create Group Card Component
**Task:** Build reusable group card component.

**File:** `components/GroupCard.tsx`

**Display:**
- Group avatar
- Group name
- Member count
- Balance amount (color-coded)
- Tap to navigate to group detail

**Expected Result:** Group cards displaying correctly.

---

## Step 4.3: Create Groups API Hooks
**Task:** Create React Query hooks for groups.

**File:** `hooks/useGroups.ts`

**Hooks:**
- useGroups() - Get user's groups
- useCreateGroup() - Create group mutation
- useJoinGroup() - Join group mutation

**Expected Result:** Groups data fetching and mutations working.

---

## Step 4.4: Create Create Group Screen
**Task:** Build group creation form.

**File:** `app/group/create.tsx`

**Fields:**
- Avatar picker (optional)
- Group Name (required, 2-100 chars)
- Description (optional, max 500 chars)
- Currency selector
- Max Members (default: 50)

**Logic:**
- Validate form
- Upload avatar if provided
- Create group in database
- Add creator as admin member
- Navigate to group detail

**Reference:** View 16 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Group creation working.

---

## Step 4.5: Create Join Group Screen
**Task:** Build join group via invite code screen.

**File:** `app/group/join.tsx`

**UI Elements:**
- Illustration
- Headline: "Enter invite code"
- 6-character code input (auto-uppercase, auto-advance)
- "OR" divider
- "Scan QR Code" button (optional)
- Join button

**Logic:**
- Validate code format
- Lookup group by invite code
- Show group preview
- Join group on confirmation

**Reference:** View 17 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Join group flow working.

---

## Step 4.6: Implement Invite Code Generation
**Task:** Ensure invite codes are generated on group creation.

**Note:** This should be handled by database trigger (from MVP-blueprint.md), but verify it works.

**Expected Result:** Every group has unique 6-character invite code.

---

## Step 4.7: Add Search Functionality to Home Screen
**Task:** Implement group search/filter.

**Features:**
- Search by group name
- Filter by active/archived
- Real-time search results

**Expected Result:** Users can search their groups.

---

## Step 4.8: Add Pull to Refresh
**Task:** Add pull-to-refresh to groups list.

**Implementation:** Use RefreshControl in FlatList

**Expected Result:** Users can refresh groups list.

---

# PHASE 5: GROUP DETAILS & MANAGEMENT

## Step 5.1: Create Group Detail Screen Layout
**Task:** Build group detail screen with tabs.

**File:** `app/group/[id].tsx`

**Structure:**
- Header (back, group name, settings icon)
- Tab navigation (Expenses, Balances, Members)
- Tab content area

**Reference:** View 13, 14, 15 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Group detail screen with tab navigation.

---

## Step 5.2: Create Expenses Tab
**Task:** Build expenses list tab.

**File:** `components/group/ExpensesTab.tsx`

**UI Elements:**
- Your balance chip (collapsible)
- Filter icon
- Expenses list (ExpenseCard components)
- Floating Action Button (Add Expense)
- Empty state

**Reference:** View 13 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Expenses tab displaying group expenses.

---

## Step 5.3: Create Expense Card Component
**Task:** Build expense card for list display.

**File:** `components/ExpenseCard.tsx`

**Display:**
- Category icon
- Title
- Paid by (avatar + name)
- Date
- Amount
- Your share pill
- Tap to open detail

**Expected Result:** Expense cards displaying correctly.

---

## Step 5.4: Create Balances Tab
**Task:** Build balances and settlements tab.

**File:** `components/group/BalancesTab.tsx`

**UI Elements:**
- Summary card (Your Balance)
- "Settle Up" section with settlement cards
- Individual balances section (expandable)

**Reference:** View 14 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Balances tab showing settlement suggestions.

---

## Step 5.5: Create Members Tab
**Task:** Build members list tab.

**File:** `components/group/MembersTab.tsx`

**UI Elements:**
- "Invite Members" button
- Members count
- Members list (MemberCard components)

**Reference:** View 15 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Members tab displaying group members.

---

## Step 5.6: Create Member Card Component
**Task:** Build member card component.

**File:** `components/MemberCard.tsx`

**Display:**
- Avatar
- Name
- Role badge (Admin/Member)
- Joined date
- Action menu (if admin viewing)

**Expected Result:** Member cards displaying correctly.

---

## Step 5.7: Create Group Settings Screen
**Task:** Build group settings screen.

**File:** `app/group/settings/[id].tsx`

**Sections:**
- Group Info (admin only): Edit name, description, avatar, currency
- Invite & Members: Invite code display, share options, max members
- Notifications: Toggle switches
- Danger Zone: Leave Group / Archive Group

**Reference:** View 18 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Group settings screen working.

---

## Step 5.8: Create Invite Members Screen
**Task:** Build dedicated invite screen.

**File:** `app/group/invite/[id].tsx`

**UI Elements:**
- Large invite code display
- Copy button
- Share options (link, WhatsApp, SMS, Email)
- QR code section (optional)
- "How it works" expandable section

**Reference:** View 19 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Invite members screen with sharing working.

---

## Step 5.9: Implement Leave Group Functionality
**Task:** Add leave group with confirmation.

**Logic:**
- Show confirmation dialog
- Update group_members status to 'inactive'
- Navigate back to home screen

**Expected Result:** Users can leave groups safely.

---

## Step 5.10: Implement Archive Group Functionality
**Task:** Add archive group (admin only).

**Logic:**
- Show confirmation dialog
- Update group is_active = false
- Archive all related data
- Navigate back to home screen

**Expected Result:** Admins can archive groups.

---

## Step 5.11: Create Group API Hooks
**Task:** Create React Query hooks for group operations.

**File:** `hooks/useGroup.ts`

**Hooks:**
- useGroup(id) - Get single group
- useGroupMembers(id) - Get group members
- useGroupExpenses(id) - Get group expenses
- useUpdateGroup() - Update group mutation
- useLeaveGroup() - Leave group mutation
- useArchiveGroup() - Archive group mutation

**Expected Result:** All group operations working via hooks.

---

# PHASE 6: EXPENSES CORE

## Step 6.1: Create Add Expense Screen Layout
**Task:** Build add expense form structure.

**File:** `app/expense/create.tsx` or `app/expense/create/[groupId].tsx`

**Sections:**
- Header (Cancel, Title, Add button)
- Receipt photo section
- Basic info (title, amount, date, category)
- Paid by selector
- Split type tabs (Equal, Percentage, Custom)
- Recurring settings (expandable)
- Summary card (sticky bottom)

**Reference:** View 20 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Add expense screen layout complete.

---

## Step 6.2: Implement Basic Expense Form Fields
**Task:** Add title, amount, date, category inputs.

**Fields:**
- Title input (required, 2-200 chars)
- Amount input (currency formatted, required, > 0)
- Date picker (default: today)
- Category selector (emoji chips)

**Validation:** Real-time validation with error messages

**Expected Result:** Basic expense fields working.

---

## Step 6.3: Create Category Picker Component
**Task:** Build category selection modal/bottom sheet.

**File:** `components/CategoryPicker.tsx`

**UI:**
- Grid of category emojis
- Default categories (Rent, Groceries, etc.)
- Custom categories (if any)
- Search functionality

**Reference:** View 29 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Category picker working.

---

## Step 6.4: Create Date Picker Component
**Task:** Build date picker bottom sheet.

**File:** `components/DatePicker.tsx`

**Features:**
- Calendar view
- Quick date chips (Today, Yesterday, etc.)
- Month navigation
- Date selection

**Reference:** View 30 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Date picker working.

---

## Step 6.5: Implement Receipt Photo Upload
**Task:** Add receipt photo picker and upload.

**Features:**
- Image picker (camera/gallery)
- Image compression (max 2MB)
- Upload to Supabase Storage (receipts bucket)
- Generate thumbnail
- Display thumbnail in form

**Expected Result:** Receipt upload working.

---

## Step 6.6: Create Paid By Selector
**Task:** Build member selector for "paid by" field.

**Component:** Dropdown or modal showing group members

**Default:** Current user

**Expected Result:** Users can select who paid the expense.

---

## Step 6.7: Create Expenses API Hooks
**Task:** Create React Query hooks for expenses.

**File:** `hooks/useExpenses.ts`

**Hooks:**
- useExpenses(groupId) - Get group expenses (paginated)
- useExpense(id) - Get single expense
- useCreateExpense() - Create expense mutation
- useUpdateExpense() - Update expense mutation
- useDeleteExpense() - Delete expense mutation

**Expected Result:** Expense operations working via hooks.

---

## Step 6.8: Implement Basic Expense Creation (Equal Split)
**Task:** Create expense with equal split.

**Logic:**
- Validate form
- Upload receipt if provided
- Create expense record
- Create expense_splits for selected members (equal amounts)
- Navigate to expense detail or group detail

**Expected Result:** Equal split expenses can be created.

---

# PHASE 7: EXPENSE SPLITS

## Step 7.1: Create Split Configuration Modal
**Task:** Build split configuration screen/modal.

**File:** `app/expense/split-config.tsx` or modal component

**Structure:**
- Header (Back, Title, Done)
- Tabs (Equal, Percentage, Custom)
- Member list
- Live preview card
- Done button

**Reference:** View 21, 22, 23 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Split configuration modal structure ready.

---

## Step 7.2: Implement Equal Split Configuration
**Task:** Build equal split tab.

**File:** `components/expense/EqualSplitTab.tsx`

**Features:**
- Member list with checkboxes
- "Select All" button
- Live calculation preview
- Per-person amount display

**Logic:**
- Calculate: amount / selectedMembers.length
- Update preview in real-time

**Reference:** View 21 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Equal split configuration working.

---

## Step 7.3: Implement Percentage Split Configuration
**Task:** Build percentage split tab.

**File:** `components/expense/PercentageSplitTab.tsx`

**Features:**
- Circular progress indicator (total %)
- Member list with percentage inputs/sliders
- Calculated amounts per member
- "Auto-adjust" button
- Validation: total must equal 100%

**Reference:** View 22 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Percentage split configuration working.

---

## Step 7.4: Implement Custom Split Configuration
**Task:** Build custom amount split tab.

**File:** `components/expense/CustomSplitTab.tsx`

**Features:**
- Total indicator with progress bar
- Member list with amount inputs
- Percentage shown per member
- "Split Remaining" button
- Validation: total must equal expense amount (±$0.01)

**Reference:** View 23 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Custom split configuration working.

---

## Step 7.5: Update Expense Creation with All Split Types
**Task:** Integrate all split types into expense creation.

**Logic:**
- Based on selected split type, create appropriate expense_splits
- Store split_metadata for percentage/custom splits
- Validate splits before creation

**Expected Result:** All three split types working in expense creation.

---

## Step 7.6: Create Split Validation Utilities
**Task:** Create validation functions for splits.

**File:** `lib/validation/expenseValidation.ts`

**Functions:**
- validateEqualSplit(members, amount)
- validatePercentageSplit(percentages, amount)
- validateCustomSplit(amounts, totalAmount)

**Expected Result:** Split validation working correctly.

---

# PHASE 8: EXPENSE DETAIL & MANAGEMENT

## Step 8.1: Create Expense Detail Screen
**Task:** Build expense detail view.

**File:** `app/expense/[id].tsx`

**Sections:**
- Header (back, menu)
- Receipt image (if exists)
- Expense info card
- Your share card
- Split details section
- Recurring info (if applicable)
- Comments section
- Activity log (expandable)

**Reference:** View 24 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Expense detail screen displaying all information.

---

## Step 8.2: Create Receipt Viewer Modal
**Task:** Build fullscreen receipt viewer.

**File:** `components/ReceiptViewer.tsx`

**Features:**
- Fullscreen image display
- Pinch to zoom
- Pan when zoomed
- Rotate button
- Share button
- Swipe down to dismiss

**Reference:** View 28 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Fullscreen receipt viewer working.

---

## Step 8.3: Create Mark as Paid Modal
**Task:** Build payment confirmation modal.

**File:** `components/MarkAsPaidModal.tsx`

**UI:**
- Checkmark icon
- Amount display
- "to [User]" text
- Optional note input
- Confirm/Cancel buttons

**Logic:**
- Update expense_split is_paid = true
- Create settlement record (optional)
- Send notification to payee

**Reference:** View 25 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Mark as paid flow working.

---

## Step 8.4: Implement Mark as Paid Functionality
**Task:** Add mark as paid API call and UI update.

**Logic:**
- Update expense_splits table
- Update expense is_settled if all splits paid
- Invalidate React Query cache
- Show success animation

**Expected Result:** Users can mark expenses as paid.

---

## Step 8.5: Create Edit Expense Screen
**Task:** Build expense editing form.

**File:** `app/expense/edit/[id].tsx`

**Features:**
- Pre-filled form with existing data
- Warning banner if splits already paid
- Disabled fields if fully settled
- Save changes

**Reference:** EditExpenseScreen from rommate-expenses-blueprint.md

**Expected Result:** Expense editing working.

---

## Step 8.6: Create Delete Expense Modal
**Task:** Build delete confirmation modal.

**File:** `components/DeleteConfirmationModal.tsx`

**UI:**
- Warning icon
- Title: "Delete Expense?"
- Description with consequences
- "Type DELETE to confirm" input
- Delete/Cancel buttons

**Logic:**
- Soft delete (is_deleted = true)
- Show warning if members have paid

**Reference:** View 27 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Delete expense flow working.

---

## Step 8.7: Implement Expense Filtering
**Task:** Add filter functionality to expenses list.

**File:** `components/FilterModal.tsx` or update ExpensesTab

**Filters:**
- Date range (Today, This Week, This Month, Custom)
- Categories (multi-select)
- Amount range (slider)
- Status (Paid, Unpaid, All)

**Reference:** View 26 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Expense filtering working.

---

## Step 8.8: Add Expense List Pagination
**Task:** Implement infinite scroll for expenses.

**Implementation:** Use useInfiniteQuery from React Query

**Features:**
- Load 20 expenses per page
- Load more on scroll to bottom
- Loading indicator

**Expected Result:** Expenses list paginated and performant.

---

# PHASE 9: SETTLEMENTS & BALANCES

## Step 9.1: Create Balance Calculation Function
**Task:** Create function to calculate group balances.

**File:** `lib/balances.ts` or use Supabase RPC function

**Logic:**
- Calculate total paid per user
- Calculate total owed per user
- Calculate net balance per user
- Return balance summary

**Reference:** calculate_group_balances function from MVP-blueprint.md

**Expected Result:** Balance calculations accurate.

---

## Step 9.2: Create Settlement Calculation Function
**Task:** Create simplified settlements algorithm.

**File:** `lib/settlements.ts` or use Supabase RPC function

**Logic:**
- Pair debtors with creditors
- Minimize number of transactions
- Return settlement suggestions

**Reference:** calculate_simplified_settlements function from MVP-blueprint.md

**Expected Result:** Settlement suggestions accurate.

---

## Step 9.3: Create Settlements Screen
**Task:** Build app-wide settlements screen.

**File:** `app/(tabs)/settlements.tsx`

**Sections:**
- Summary card (Total You Owe, Total Owed to You, Net Balance)
- "You Owe" section
- "Owed to You" section
- "All Settled Up" empty state
- History tab

**Reference:** View 11 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Settlements screen displaying balances.

---

## Step 9.4: Create Settlement Card Component
**Task:** Build settlement card for list display.

**File:** `components/SettlementCard.tsx`

**Display:**
- From user avatar + name
- Arrow
- To user avatar + name
- Amount
- Group name
- "Settle Up" button
- Expense breakdown (expandable)

**Expected Result:** Settlement cards displaying correctly.

---

## Step 9.5: Implement Settlement Mark as Paid
**Task:** Add mark settlement as paid functionality.

**Logic:**
- Mark all related expense_splits as paid
- Create settlement record
- Update balances
- Send notification

**Expected Result:** Users can mark settlements as paid.

---

## Step 9.6: Create Balance Summary Cards
**Task:** Build balance summary components.

**Components:**
- Group balance card
- App-wide balance card
- Individual member balance row

**Expected Result:** Balance summaries displaying correctly.

---

## Step 9.7: Create Settlements API Hooks
**Task:** Create React Query hooks for settlements.

**File:** `hooks/useSettlements.ts`

**Hooks:**
- useGroupBalances(groupId) - Get group balances
- useSettlements(groupId) - Get settlement suggestions
- useSettlementHistory(groupId) - Get past settlements
- useMarkSettlementPaid() - Mark settlement mutation

**Expected Result:** Settlement operations working via hooks.

---

## Step 9.8: Update Balances Tab with Real Data
**Task:** Connect balances tab to actual balance calculations.

**Update:** `components/group/BalancesTab.tsx`

**Features:**
- Display calculated balances
- Show settlement suggestions
- Individual balances list

**Expected Result:** Balances tab showing real data.

---

# PHASE 10: COMMENTS & ACTIVITY

## Step 10.1: Create Comments Section Component
**Task:** Build comments section for expense detail.

**File:** `components/CommentsSection.tsx`

**Features:**
- Comment input (sticky)
- Comments list
- User avatar + name + time
- Delete own comments
- Real-time updates (will add in Phase 11)

**Expected Result:** Comments section displaying and adding comments.

---

## Step 10.2: Create Comment Card Component
**Task:** Build individual comment card.

**File:** `components/CommentCard.tsx`

**Display:**
- User avatar
- User name
- Comment text
- Timestamp (relative)
- Delete button (if own comment)

**Expected Result:** Comment cards displaying correctly.

---

## Step 10.3: Create Comments API Hooks
**Task:** Create React Query hooks for comments.

**File:** `hooks/useComments.ts`

**Hooks:**
- useComments(expenseId) - Get expense comments
- useAddComment() - Add comment mutation
- useDeleteComment() - Delete comment mutation

**Expected Result:** Comment operations working via hooks.

---

## Step 10.4: Create Activity Feed Screen
**Task:** Build activity timeline screen.

**File:** `app/(tabs)/activity.tsx`

**Features:**
- Header with filter button
- Filter chips (All, Expenses, Comments, Settlements, Members)
- Activity cards grouped by date
- Pull to refresh
- Empty state

**Reference:** View 10 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Activity feed displaying group activities.

---

## Step 10.5: Create Activity Card Component
**Task:** Build activity card for feed.

**File:** `components/ActivityCard.tsx`

**Display:**
- Actor avatar
- Activity description
- Time (relative)
- Preview (amount, comment text, etc.)
- Group badge
- Unread indicator
- Tap to navigate to detail

**Expected Result:** Activity cards displaying correctly.

---

## Step 10.6: Create Activity API Hooks
**Task:** Create React Query hooks for activity.

**File:** `hooks/useActivity.ts`

**Hooks:**
- useActivity() - Get user's activity feed (paginated)
- useActivityFilters() - Filter activity by type/group

**Expected Result:** Activity feed data loading correctly.

---

## Step 10.7: Implement Activity Logging
**Task:** Log activities when actions occur.

**Logic:**
- Log expense_created, expense_updated, expense_deleted
- Log comment_added
- Log split_marked_paid
- Log member_joined, member_left
- Log settlement_created

**Implementation:** Database triggers or API calls

**Expected Result:** Activities logged for all major actions.

---

## Step 10.8: Add Activity Filtering
**Task:** Implement filter functionality for activity feed.

**Filters:**
- By type (Expenses, Comments, Settlements, Members)
- By group
- By date range

**Expected Result:** Users can filter activity feed.

---

# PHASE 11: REAL-TIME UPDATES

## Step 11.1: Setup Supabase Realtime Subscriptions
**Task:** Configure real-time subscriptions for expenses.

**File:** `hooks/useRealtimeExpenses.ts`

**Features:**
- Subscribe to expense changes (INSERT, UPDATE, DELETE)
- Update React Query cache on changes
- Handle optimistic updates

**Expected Result:** Expenses update in real-time.

---

## Step 11.2: Add Real-time Comments
**Task:** Subscribe to comment changes.

**File:** Update `hooks/useComments.ts` or create `hooks/useRealtimeComments.ts`

**Features:**
- Subscribe to expense_comments table
- Add new comments to UI immediately
- Handle comment deletions

**Expected Result:** Comments appear in real-time.

---

## Step 11.3: Add Real-time Activity Updates
**Task:** Subscribe to activity_log changes.

**File:** `hooks/useRealtimeActivity.ts`

**Features:**
- Subscribe to activity_log table
- Prepend new activities to feed
- Update unread counts

**Expected Result:** Activity feed updates in real-time.

---

## Step 11.4: Add Real-time Balance Updates
**Task:** Subscribe to expense_splits changes for balance updates.

**File:** Update balance hooks

**Logic:**
- When expense_splits update (mark as paid), invalidate balance queries
- Recalculate balances automatically

**Expected Result:** Balances update when payments are marked.

---

## Step 11.5: Implement Optimistic Updates
**Task:** Add optimistic updates for better UX.

**Implementation:** Use React Query's optimistic updates

**Actions:**
- Create expense (show immediately)
- Add comment (show immediately)
- Mark as paid (update immediately)

**Expected Result:** UI feels instant with optimistic updates.

---

## Step 11.6: Handle Realtime Connection Errors
**Task:** Add error handling for realtime subscriptions.

**Features:**
- Retry on disconnect
- Show connection status indicator
- Fallback to polling if realtime fails

**Expected Result:** App handles realtime connection issues gracefully.

---

# PHASE 12: RECURRING EXPENSES

## Step 12.1: Add Recurring Toggle to Add Expense
**Task:** Add recurring settings section to expense form.

**File:** Update `app/expense/create.tsx`

**Fields:**
- "Make recurring" toggle
- Frequency selector (Weekly, Biweekly, Monthly, Yearly)
- Day selector
- End date picker (optional)

**Expected Result:** Users can mark expenses as recurring.

---

## Step 12.2: Create Recurring Expense Configuration
**Task:** Build recurring expense settings UI.

**Component:** Expandable section in expense form

**Validation:**
- Frequency required if recurring
- Day must be valid for frequency
- End date must be after start date

**Expected Result:** Recurring configuration working.

---

## Step 12.3: Update Expense Creation for Recurring
**Task:** Save recurring configuration when creating expense.

**Logic:**
- Store recurring_frequency, recurring_day, recurring_end_date
- Calculate next_occurrence_date
- Set is_recurring = true

**Expected Result:** Recurring expenses saved correctly.

---

## Step 12.4: Create Recurring Expense Management Screen
**Task:** Build screen to view/manage recurring expenses.

**File:** `app/expense/recurring.tsx` or add to group detail

**Features:**
- List of recurring expenses
- View all instances
- Edit recurring settings
- Cancel recurring expense

**Expected Result:** Users can manage recurring expenses.

---

## Step 12.5: Setup Recurring Expense Auto-Creation
**Task:** Create Supabase Edge Function or cron job.

**Note:** This is backend work - create Edge Function that:
- Runs daily
- Finds recurring expenses with next_occurrence_date <= today
- Creates new expense instances
- Updates next_occurrence_date

**Expected Result:** Recurring expenses auto-create on schedule.

---

## Step 12.6: Display Recurring Info in Expense Detail
**Task:** Show recurring information in expense detail screen.

**Display:**
- Recurring badge/icon
- Frequency
- Next occurrence date
- "View all instances" link

**Expected Result:** Recurring info visible in expense detail.

---

# PHASE 13: PUSH NOTIFICATIONS

## Step 13.1: Setup Expo Notifications
**Task:** Configure Expo Notifications.

**File:** `lib/notifications.ts`

**Setup:**
- Request permissions
- Get push token
- Configure notification handler

**Expected Result:** Notifications permission requested and token obtained.

---

## Step 13.2: Register Push Token with Backend
**Task:** Save push token to database.

**File:** Update `lib/notifications.ts`

**Logic:**
- Get Expo push token
- Save to push_tokens table
- Update on app launch

**Expected Result:** Push tokens stored in database.

---

## Step 13.3: Create Notification Types
**Task:** Define notification types and handlers.

**Types:**
- New expense added
- Payment marked as paid
- New comment on your expense
- Member joined group
- Recurring expense created

**Expected Result:** Notification types defined.

---

## Step 13.4: Create In-App Notification Center
**Task:** Build notification list screen.

**File:** `app/notifications.tsx` or add to profile

**Features:**
- List of notifications
- Mark as read
- Tap to navigate to related screen
- Unread badge

**Expected Result:** In-app notification center working.

---

## Step 13.5: Setup Notification Preferences
**Task:** Add notification settings to profile.

**File:** Update `app/settings/notifications.tsx`

**Settings:**
- Master toggle
- Per-type toggles
- Per-group settings
- Quiet hours

**Expected Result:** Users can control notification preferences.

---

## Step 13.6: Create Notification Sending Function
**Task:** Create function to send notifications (backend).

**Note:** Create Supabase Edge Function that:
- Sends push notifications via Expo Push API
- Creates notification records in database
- Respects user preferences

**Expected Result:** Notifications sent when events occur.

---

## Step 13.7: Handle Notification Taps
**Task:** Navigate to relevant screen when notification tapped.

**Logic:**
- Parse notification data
- Navigate to expense detail, group detail, etc.
- Mark notification as read

**Expected Result:** Notification taps navigate correctly.

---

# PHASE 14: POLISH & LAUNCH

## Step 14.1: Add Comprehensive Error Handling
**Task:** Add error boundaries and error handling throughout app.

**Files:**
- `components/ErrorBoundary.tsx` - React error boundary
- Update all API calls with error handling
- Show user-friendly error messages

**Expected Result:** App handles errors gracefully.

---

## Step 14.2: Add Loading States Everywhere
**Task:** Ensure all async operations show loading states.

**Implementation:**
- Skeleton loaders for lists
- Spinners for buttons
- Loading overlays for modals

**Expected Result:** No operations feel unresponsive.

---

## Step 14.3: Add Empty States Everywhere
**Task:** Add empty states to all list screens.

**Screens:**
- No groups
- No expenses
- No activity
- No settlements
- No comments

**Expected Result:** All empty states implemented.

---

## Step 14.4: Implement Form Validation Messages
**Task:** Add clear validation messages to all forms.

**Features:**
- Inline error messages
- Real-time validation
- Clear error states

**Expected Result:** Form validation user-friendly.

---

## Step 14.5: Add Success Animations
**Task:** Add success feedback for actions.

**Animations:**
- Checkmark on success
- Toast notifications
- Confetti for milestones (optional)

**Reference:** View 39 from ALL-FIGMA-PROMPTS-COMPLETE.md

**Expected Result:** Success actions feel rewarding.

---

## Step 14.6: Setup PostHog Analytics
**Task:** Integrate PostHog for analytics.

**File:** `lib/analytics.ts`

**Events to track:**
- User signup/signin
- Group created/joined
- Expense added
- Settlement marked paid
- Feature usage

**Expected Result:** Analytics tracking working.

---

## Step 14.7: Add Feature Flags (PostHog)
**Task:** Setup feature flags for gradual rollout.

**Flags:**
- enable_recurring_expenses
- enable_dark_mode (future)
- enable_ocr_scanning (future)

**Expected Result:** Feature flags working.

---

## Step 14.8: Optimize Images
**Task:** Ensure all images are optimized.

**Optimizations:**
- Compress avatars and receipts
- Use appropriate image sizes
- Lazy load images in lists

**Expected Result:** App loads images efficiently.

---

## Step 14.9: Add Offline Detection
**Task:** Detect offline state and show appropriate UI.

**Features:**
- Network status detection
- Offline banner
- Queue actions when offline
- Sync when back online

**Expected Result:** App handles offline gracefully.

---

## Step 14.10: Performance Optimization
**Task:** Optimize app performance.

**Optimizations:**
- Memoize expensive components
- Optimize React Query cache
- Reduce re-renders
- Optimize list rendering (FlatList best practices)

**Expected Result:** App performs smoothly.

---

## Step 14.11: Test on Real Devices
**Task:** Test app on physical iOS and Android devices.

**Testing:**
- All user flows
- Edge cases
- Performance
- Battery usage

**Expected Result:** App tested and working on real devices.

---

## Step 14.12: Fix Critical Bugs
**Task:** Fix all discovered bugs.

**Process:**
- Create bug list
- Prioritize by severity
- Fix and test
- Verify fixes

**Expected Result:** All critical bugs fixed.

---

## Step 14.13: Create App Icon and Splash Screen
**Task:** Design and add app icon and splash screen.

**Assets:**
- App icon (1024x1024)
- Splash screen
- iOS and Android variants

**Expected Result:** App icon and splash screen ready.

---

## Step 14.14: Prepare App Store Assets
**Task:** Create screenshots and descriptions.

**Assets:**
- 5 screenshots per platform
- App description (use splitmate-metadata.md)
- Keywords
- Promotional text

**Expected Result:** App store assets ready.

---

## Step 14.15: Build iOS App (EAS Build)
**Task:** Build iOS app for TestFlight.

**Commands:**
```bash
eas build --platform ios --profile production
```

**Expected Result:** iOS build ready for TestFlight.

---

## Step 14.16: Build Android App (EAS Build)
**Task:** Build Android app for Play Store.

**Commands:**
```bash
eas build --platform android --profile production
```

**Expected Result:** Android build ready for Play Store.

---

## Step 14.17: Submit to TestFlight (iOS)
**Task:** Submit iOS app to TestFlight for beta testing.

**Process:**
- Upload build
- Add beta testers
- Test internally first

**Expected Result:** App in TestFlight for beta testing.

---

## Step 14.18: Submit to Play Console Internal Testing (Android)
**Task:** Submit Android app for internal testing.

**Process:**
- Upload build
- Create internal testing track
- Add testers

**Expected Result:** App in Play Console for testing.

---

## Step 14.19: Beta Testing and Feedback
**Task:** Collect feedback from beta testers.

**Process:**
- Provide testing checklist
- Collect feedback
- Fix critical issues
- Iterate

**Expected Result:** Beta testing complete, issues fixed.

---

## Step 14.20: Final Build and Submission
**Task:** Create final production builds and submit to stores.

**Process:**
- Build final iOS version
- Build final Android version
- Submit to App Store
- Submit to Play Store

**Expected Result:** App submitted to both stores! 🎉

---

# 📝 NOTES FOR CURSOR AI

## How to Use This File

1. **Work through steps sequentially** - Each step builds on previous ones
2. **Test after each step** - Don't move on until current step works
3. **Reference the blueprints** - Check MVP-blueprint.md and ALL-FIGMA-PROMPTS-COMPLETE.md for details
4. **One step at a time** - Feed one step to Cursor, complete it, then move to next

## Dependencies

- Steps in Phase 1 must be completed before any other phases
- Authentication (Phase 2) must be done before Groups (Phase 4)
- Groups (Phase 4) must be done before Expenses (Phase 6)
- Expenses (Phase 6) must be done before Splits (Phase 7)

## Testing Checklist

After each phase, test:
- ✅ All screens render without errors
- ✅ Navigation works correctly
- ✅ Data loads from Supabase
- ✅ Forms validate correctly
- ✅ Errors are handled gracefully

## Common Issues

- **Supabase RLS policies** - Make sure RLS is configured correctly
- **TypeScript errors** - Fix types as you go
- **Navigation** - Use Expo Router correctly
- **Styling** - Follow NativeWind/Tailwind patterns

---

**Total Steps: ~150+ small, manageable tasks**

**Estimated Time: 6 weeks (as per MVP-blueprint.md)**

**Ready to start? Begin with Step 1.1! 🚀**

