import { NextResponse } from 'next/server';
import { sendSlackFeedback, validateFeedback } from '@/lib/server/slack-feedback';
import { forwardFeedback } from '@/lib/server/feedback-forward';

/**
 * One answer, one POST. The form posts per step rather than on submit, so a
 * visitor who answers the first question and leaves has still told us
 * something, which at our volume is the difference between one data point and
 * none.
 *
 * Always answers 200 to the browser on a validated payload, even if the Slack
 * send fails: the visitor did their part and there is nothing useful to show
 * them about our webhook.
 */
export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'bad-json' }, { status: 400 });
  }

  const result = validateFeedback(body);
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  // Both, and neither can fail the other: Slack is how an answer gets noticed
  // today; the dashboard, beside the visit's recording (Mark, 2026-11-11), is
  // where a pattern becomes visible across several answers, and where
  // ScanArt Control Centre files them from. (The copy in socialagent's Neon
  // "Feedback" table stopped with T-0639 phase 6: socialagent is retired.)
  await Promise.allSettled([sendSlackFeedback(result), forwardFeedback(result, request.headers)]);

  return NextResponse.json({ ok: true });
}
