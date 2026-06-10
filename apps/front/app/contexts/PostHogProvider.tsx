'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { posthog } from '../lib/posthog';

interface PostHogContextType {
  posthog: typeof posthog;
}

const PostHogContext = createContext<PostHogContextType | undefined>(undefined);

interface PostHogProviderProps {
  children: ReactNode;
}

const PostHogProvider = ({ children }: PostHogProviderProps) => {
  return <PostHogContext.Provider value={{ posthog }}>{children}</PostHogContext.Provider>;
};

const usePostHog = (): PostHogContextType => {
  const context = useContext(PostHogContext);

  if (context === undefined) {
    throw new Error('usePostHog must be used within a PostHogProvider');
  }

  return context;
};

export { PostHogProvider, usePostHog };
export type { PostHogContextType };
