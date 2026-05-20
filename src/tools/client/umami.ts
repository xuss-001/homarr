declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, unknown>) => void;
    };
  }
}

export const umamiTrack = (eventName: string, data?: Record<string, unknown>) => {
  if (typeof window.umami !== 'undefined') {
    window.umami.track(eventName, data);
  }
};
