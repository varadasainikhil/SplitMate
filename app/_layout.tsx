import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { initPostHog, trackEvent } from '@/lib/posthog';
import { View, Text } from 'react-native';

export default function RootLayout() {
  const [isPostHogReady, setIsPostHogReady] = useState(false);

  useEffect(() => {
    // Initialize PostHog on app startup
    const setupPostHog = async () => {
      try {
        const posthog = await initPostHog();
        setIsPostHogReady(true);

        if (posthog) {
          // Track app opened event
          trackEvent('app_opened');
        }
      } catch (error) {
        console.error('Error initializing PostHog:', error);
        setIsPostHogReady(true); // Continue anyway
      }
    };

    setupPostHog();
  }, []);

  // Optional: Show loading screen while PostHog initializes
  // if (!isPostHogReady) {
  //   return (
  //     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
  //       <Text>Loading...</Text>
  //     </View>
  //   );
  // }

  return <Stack />;
}
