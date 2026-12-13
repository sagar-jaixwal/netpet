import { financePartnerEnquirySchema } from "@/lib/validations/finance-partner";
import { handleApiError, jsonCreated, jsonError } from "@/lib/api";
import { rateLimit, pruneRateLimitBuckets } from "@/lib/security/rate-limit";
import {
  getClientIp,
  getUserAgent,
  hashIp,
  isHoneypotTriggered,
} from "@/lib/security/request";
import { submitFinancePartnerEnquiry } from "@/services/finance-partners";

export async function POST(request: Request) {
  try {
    pruneRateLimitBuckets();

    const ip = getClientIp(request);
    const limited = rateLimit(`finance-partner:${hashIp(ip)}`, 4, 60_000);
    if (!limited.success) {
      return jsonError("Too many requests. Please try again shortly.", 429);
    }

    const body = await request.json();
    if (isHoneypotTriggered(body?.company_website)) {
      return jsonCreated({ ok: true });
    }

    const data = financePartnerEnquirySchema.parse(body);
    const enquiry = await submitFinancePartnerEnquiry({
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
