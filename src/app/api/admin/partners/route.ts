import { requireStaff } from "@/lib/auth";
import { handleApiError, jsonCreated, jsonOk } from "@/lib/api";
import {
  createPartnerSchema,
  paginationSchema,
  updatePartnerSchema,
} from "@/lib/validations/admin";
import {
  createBrokerPartner,
  listBrokerPartners,
  updateBrokerPartner,
} from "@/services/finance-partners";

export async function GET(request: Request) {
  try {
    await requireStaff("partners:read");
    const { searchParams } = new URL(request.url);
    const params = paginationSchema.parse({
      page: searchParams.get("page") ?? undefined,
      pageSize: searchParams.get("pageSize") ?? undefined,
      search: searchParams.get("search") ?? undefined,
      status: searchParams.get("status") ?? undefined,
    });

    const result = await listBrokerPartners(params);
    return jsonOk(result);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const ctx = await requireStaff("partners:write");
    const body = await request.json();
    const payload = createPartnerSchema.parse(body);
    const partner = await createBrokerPartner({
      payload,
      actorId: ctx.userId,
    });
    return jsonCreated(partner);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const ctx = await requireStaff("partners:write");
    const body = await request.json();
    const id = String(body?.id ?? "");
    if (!id) {
      throw new Error("Validation failed");
    }
    const payload = updatePartnerSchema.parse(body);
    const partner = await updateBrokerPartner({
      id,
      payload,
      actorId: ctx.userId,
    });
    return jsonOk(partner);
  } catch (error) {
    return handleApiError(error);
  }
}
