import { requireStaff } from "@/lib/auth";
import { handleApiError, jsonOk } from "@/lib/api";
import {
  paginationSchema,
  updateEnquiryStatusSchema,
} from "@/lib/validations/admin";
import {
  listContactEnquiries,
  updateContactEnquiryStatus,
} from "@/services/contact";
import {
  listFinancePartnerEnquiries,
  updateFinancePartnerEnquiryStatus,
} from "@/services/finance-partners";

export async function GET(request: Request) {
  try {
    await requireStaff("enquiries:read");
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") === "finance" ? "finance" : "contact";
    const params = paginationSchema.parse({
      page: searchParams.get("page") ?? undefined,
      pageSize: searchParams.get("pageSize") ?? undefined,
      search: searchParams.get("search") ?? undefined,
      status: searchParams.get("status") ?? undefined,
    });

    const result =
      type === "finance"
        ? await listFinancePartnerEnquiries(params)
        : await listContactEnquiries(params);

    return jsonOk({ type, ...result });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const ctx = await requireStaff("enquiries:write");
    const body = await request.json();
    const type = body?.type === "finance" ? "finance" : "contact";
    const id = String(body?.id ?? "");
    if (!id) {
      throw new Error("Validation failed");
    }

    const { status } = updateEnquiryStatusSchema.parse(body);

    if (type === "finance") {
      const enquiry = await updateFinancePartnerEnquiryStatus({
        id,
        status,
        actorId: ctx.userId,
      });
      return jsonOk(enquiry);
    }

    const enquiry = await updateContactEnquiryStatus(id, status, ctx.userId);
    return jsonOk(enquiry);
  } catch (error) {
    return handleApiError(error);
  }
}
