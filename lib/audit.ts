import { prisma } from "@/lib/prisma";

export function audit(actor: string, action: string, entityType: string, entityId: string | undefined, ipAddress: string | undefined) {
  const relation = entityType === "aircraft" ? { aircraftId: entityId } : entityType === "charter-request" ? { charterRequestId: entityId } : entityType === "partner-inquiry" ? { partnerInquiryId: entityId } : {};
  return prisma.auditEvent.create({ data: { actor, action, entityType, entityId, ipAddress, ...relation } });
}
