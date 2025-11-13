/**
 * Analytics Events
 *
 * Centralized event tracking for PostHog analytics.
 * All event names and their properties are defined here for consistency.
 */

import { trackEvent } from './posthog';

// ============================================
// USER EVENTS
// ============================================

export const trackUserSignedUp = (method: 'email' | 'google') => {
  trackEvent('user_signed_up', { method });
};

export const trackUserSignedIn = (method: 'email' | 'google') => {
  trackEvent('user_signed_in', { method });
};

export const trackUserCompletedOnboarding = () => {
  trackEvent('user_completed_onboarding');
};

export const trackUserUpdatedProfile = (fields: string[]) => {
  trackEvent('user_updated_profile', { fields });
};

export const trackUserUploadedAvatar = () => {
  trackEvent('user_uploaded_avatar');
};

// ============================================
// GROUP EVENTS
// ============================================

export const trackGroupCreated = (memberCount: number) => {
  trackEvent('group_created', { member_count: memberCount });
};

export const trackGroupJoined = (method: 'code' | 'link') => {
  trackEvent('group_joined', { via: method });
};

export const trackGroupLeft = (groupId: string) => {
  trackEvent('group_left', { group_id: groupId });
};

export const trackGroupArchived = (groupId: string) => {
  trackEvent('group_archived', { group_id: groupId });
};

export const trackMemberInvited = (method: 'code' | 'link' | 'share') => {
  trackEvent('member_invited', { method });
};

// ============================================
// EXPENSE EVENTS
// ============================================

export const trackExpenseCreated = (
  splitType: 'equal' | 'percentage' | 'custom',
  amount: number,
  hasReceipt: boolean,
  memberCount: number
) => {
  trackEvent('expense_created', {
    split_type: splitType,
    amount,
    has_receipt: hasReceipt,
    member_count: memberCount,
  });
};

export const trackExpenseEdited = (expenseId: string) => {
  trackEvent('expense_edited', { expense_id: expenseId });
};

export const trackExpenseDeleted = (expenseId: string) => {
  trackEvent('expense_deleted', { expense_id: expenseId });
};

export const trackExpenseSplitConfigured = (
  splitType: 'equal' | 'percentage' | 'custom',
  memberCount: number
) => {
  trackEvent('expense_split_configured', {
    split_type: splitType,
    member_count: memberCount,
  });
};

export const trackReceiptUploaded = () => {
  trackEvent('receipt_uploaded');
};

export const trackExpenseFiltered = (filterType: 'date' | 'category' | 'status') => {
  trackEvent('expense_filtered', { filter_type: filterType });
};

// ============================================
// SETTLEMENT EVENTS
// ============================================

export const trackSettlementMarkedPaid = (amount: number) => {
  trackEvent('settlement_marked_paid', { amount });
};

export const trackBalanceViewed = (groupId: string) => {
  trackEvent('balance_viewed', { group_id: groupId });
};

// ============================================
// SOCIAL EVENTS
// ============================================

export const trackCommentAdded = (expenseId: string) => {
  trackEvent('comment_added', { expense_id: expenseId });
};

export const trackActivityViewed = (groupId: string) => {
  trackEvent('activity_viewed', { group_id: groupId });
};

export const trackNotificationReceived = (type: string) => {
  trackEvent('notification_received', { type });
};

export const trackNotificationTapped = (type: string) => {
  trackEvent('notification_tapped', { type });
};

// ============================================
// RECURRING EXPENSE EVENTS
// ============================================

export const trackRecurringExpenseCreated = (
  frequency: 'weekly' | 'biweekly' | 'monthly' | 'yearly'
) => {
  trackEvent('recurring_expense_created', { frequency });
};

export const trackRecurringExpenseGenerated = (expenseId: string) => {
  trackEvent('recurring_expense_generated', {
    expense_id: expenseId,
    auto: true,
  });
};

// ============================================
// APP EVENTS
// ============================================

export const trackScreenViewed = (screenName: string) => {
  trackEvent('screen_viewed', { screen_name: screenName });
};

export const trackButtonClicked = (buttonName: string, screenName?: string) => {
  trackEvent('button_clicked', {
    button_name: buttonName,
    screen_name: screenName,
  });
};

export const trackErrorOccurred = (
  errorType: string,
  errorMessage: string,
  screenName?: string
) => {
  trackEvent('error_occurred', {
    error_type: errorType,
    error_message: errorMessage,
    screen_name: screenName,
  });
};
