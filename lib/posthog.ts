import PostHog from 'posthog-react-native';
import Constants from 'expo-constants';

// PostHog configuration
const POSTHOG_API_KEY = Constants.expoConfig?.extra?.posthogApiKey || process.env.EXPO_PUBLIC_POSTHOG_API_KEY || '';
const POSTHOG_HOST = Constants.expoConfig?.extra?.posthogHost || process.env.EXPO_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com';

let posthogInstance: PostHog | null = null;

/**
 * Initialize PostHog analytics
 * This should be called once at app startup
 */
export const initPostHog = async (): Promise<PostHog | null> => {
  try {
    if (!POSTHOG_API_KEY) {
      console.warn('PostHog API key not found. Analytics will be disabled.');
      return null;
    }

    if (posthogInstance) {
      console.log('PostHog already initialized');
      return posthogInstance;
    }

    posthogInstance = await PostHog.initAsync(POSTHOG_API_KEY, {
      host: POSTHOG_HOST,
      // Automatically capture screen views
      captureMode: 'screen',
    });

    console.log('PostHog initialized successfully');
    return posthogInstance;
  } catch (error) {
    console.error('Failed to initialize PostHog:', error);
    return null;
  }
};

/**
 * Get the PostHog instance
 * Returns null if not initialized
 */
export const posthog = posthogInstance;

/**
 * Track a custom event
 * @param eventName - Name of the event
 * @param properties - Optional event properties
 */
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  if (posthogInstance) {
    posthogInstance.capture(eventName, properties);
  } else {
    console.warn('PostHog not initialized. Event not tracked:', eventName);
  }
};

/**
 * Identify a user
 * @param userId - Unique user identifier
 * @param properties - Optional user properties
 */
export const identifyUser = (userId: string, properties?: Record<string, any>) => {
  if (posthogInstance) {
    posthogInstance.identify(userId, properties);
  } else {
    console.warn('PostHog not initialized. User not identified:', userId);
  }
};

/**
 * Reset user identity (call on logout)
 */
export const resetUser = () => {
  if (posthogInstance) {
    posthogInstance.reset();
  }
};

/**
 * Check if a feature flag is enabled
 * @param flagKey - Feature flag key
 * @returns boolean indicating if the flag is enabled
 */
export const isFeatureEnabled = async (flagKey: string): Promise<boolean> => {
  if (posthogInstance) {
    return await posthogInstance.isFeatureEnabled(flagKey);
  }
  return false;
};

/**
 * Get feature flag payload
 * @param flagKey - Feature flag key
 * @returns The payload value or undefined
 */
export const getFeatureFlag = async (flagKey: string): Promise<any> => {
  if (posthogInstance) {
    return await posthogInstance.getFeatureFlag(flagKey);
  }
  return undefined;
};

// Export the PostHog class for direct access if needed
export { PostHog };
