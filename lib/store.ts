export type ScheduledPost = {
  id: string;
  content: string;
  platform: string;
  scheduledAt: string;
};

export const posts: ScheduledPost[] = [];