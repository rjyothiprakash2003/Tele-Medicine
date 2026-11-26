import { VideoFlagGate } from '@/components/experiment/video-flag-gate';

export default function VideoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-4xl text-ink-900">AI video consultation</h1>
      <p className="mt-2 max-w-3xl text-ink-700">
        Interact with a male or female AI avatar using microphone, captions, and interruptible speech.
        Availability is controlled by the Flagsmith flag <code>ai_video_enabled</code>.
      </p>
      <div className="mt-8">
        <VideoFlagGate />
      </div>
    </div>
  );
}
