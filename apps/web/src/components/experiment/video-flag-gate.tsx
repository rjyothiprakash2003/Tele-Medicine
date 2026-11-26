'use client';

import { useFlags } from '@flagsmith/flagsmith/react';
import { FEATURE_FLAGS } from '@/lib/experiment';
import { VideoConsultation } from '@/components/video-consultation';

/**
 * Secondary Flagsmith usage: kill-switch / gradual rollout for AI video.
 * Not the primary experiment — shows flags do real product work beyond A/B.
 */
export function VideoFlagGate() {
  const hasFlagsmith = Boolean(process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY);

  if (!hasFlagsmith) {
    return <VideoConsultation />;
  }

  return <GatedVideo />;
}

function GatedVideo() {
  const flags = useFlags([FEATURE_FLAGS.AI_VIDEO_ENABLED]);
  const enabled = flags[FEATURE_FLAGS.AI_VIDEO_ENABLED]?.enabled ?? true;

  if (!enabled) {
    return (
      <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-amber-950">
        <h2 className="font-display text-2xl">AI video is flagged off</h2>
        <p className="mt-2 text-sm">
          Flagsmith feature <code>{FEATURE_FLAGS.AI_VIDEO_ENABLED}</code> is disabled for this
          environment. Flip the flag to restore the avatar consultation without a redeploy.
        </p>
      </div>
    );
  }

  return <VideoConsultation />;
}
