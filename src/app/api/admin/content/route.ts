import { requireStaff } from "@/lib/auth";
import { handleApiError, jsonOk } from "@/lib/api";
import { updateContentSchema } from "@/lib/validations/admin";
import { listWebsiteContent, updateWebsiteContent } from "@/services/content";

export async function GET() {
  try {
    await requireStaff("content:write");
    const data = await listWebsiteContent();
    return jsonOk({ data });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const ctx = await requireStaff("content:write");
    const body = await request.json();
    const id = String(body?.id ?? "");
    if (!id) {
      throw new Error("Validation failed");
    }
    const payload = updateContentSchema.parse(body);
    const content = await updateWebsiteContent({
      id,
      payload,
      actorId: ctx.userId,
    });
    return jsonOk(content);
  } catch (error) {
    return handleApiError(error);
  }
}
