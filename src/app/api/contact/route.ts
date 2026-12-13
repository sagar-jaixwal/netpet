import { contactEnquirySchema } from "@/lib/validations/contact";
import { handleApiError, jsonCreated, jsonError } from "@/lib/api";
import { rateLimit, pruneRateLimitBuckets } from "@/lib/security/rate-limit";
import {
  getClientIp,
  getUserAgent,
  hashIp,
  isHoneypotTriggered,
} from "@/lib/security/request";
import { submitContactEnquiry } from "@/services/contact";

export async function POST(request: Request) {
  try {
    pruneRateLimitBuckets();

    const ip = getClientIp(request);
    const limited = rateLimit(`contact:${hashIp(ip)}`, 5, 60_000);
    if (!limited.success) {
      return jsonError("Too many requests. Please try again shortly.", 429);
    }

    const body = await request.json();
    if (isHoneypotTriggered(body?.company_website)) {
      return jsonCreated({ ok: true });
    }

    const data = contactEnquirySchema.parse(body);
    const enquiry = await submitContactEnquiry({
      data,
      ipHash: hashIp(ip),
      userAgent: getUserAgent(request),
    });

    return jsonCreated({
      ok: true,
      id: enquiry.id,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
