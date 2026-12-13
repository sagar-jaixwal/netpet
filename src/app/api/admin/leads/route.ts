import { requireStaff } from "@/lib/auth";
import { handleApiError, jsonCreated, jsonOk } from "@/lib/api";
import {
  createLeadSchema,
  paginationSchema,
  updateLeadSchema,
} from "@/lib/validations/admin";
import { createLead, listLeads, updateLead } from "@/services/leads";

export async function GET(request: Request) {
  try {
    await requireStaff("leads:read");
    const { searchParams } = new URL(request.url);
    const params = paginationSchema.parse({
      page: searchParams.get("page") ?? undefined,
      pageSize: searchParams.get("pageSize") ?? undefined,
      search: searchParams.get("search") ?? undefined,
      status: searchParams.get("status") ?? undefined,
    });

    const result = await listLeads(params);
    return jsonOk(result);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const ctx = await requireStaff("leads:write");
    const body = await request.json();
    const payload = createLeadSchema.parse(body);
    const lead = await createLead({ payload, actorId: ctx.userId });
    return jsonCreated(lead);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const ctx = await requireStaff("leads:write");
    const body = await request.json();
    const id = String(body?.id ?? "");
    if (!id) {
      throw new Error("Validation failed");
    }
    const payload = updateLeadSchema.parse(body);
    const lead = await updateLead({ id, payload, actorId: ctx.userId });
    return jsonOk(lead);
  } catch (error) {
    return handleApiError(error);
  }
}
