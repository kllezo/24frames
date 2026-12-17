import { notFound, redirect } from "next/navigation";
import CommissionStudio from "@/components/studio/CommissionStudio";
import { currentAccount, leadVisible } from "@/lib/portal/guard";
import { getAccount, getQuote } from "@/lib/portal/store";
import { getConfig } from "@/lib/studio/server/repository";
import { configFor } from "@/lib/portal/pricing";

export const dynamic = "force-dynamic";

/* The team edits a quotation's selections (occasions, crew, delivery) in the
   quote builder; saving updates the same desk quotation. */
export default async function DeskEditQuote({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const me = await currentAccount();
  if (!me) redirect("/desk/login");
  if (me.role === "client") redirect("/account");
  const q = await getQuote(id).catch(() => null);
  if (!q || !leadVisible(me, q.managerId)) notFound();
  if (q.status === "accepted" || q.status === "draft" || q.lost) redirect(`/desk?q=${id}`);
  const client = await getAccount(q.clientId).catch(() => null);
  const config = configFor((await getConfig()).config, client);
  return (
    <CommissionStudio
      config={config}
      consultant={me.name}
      storageIssue={null}
      portal={{
        quoteId: q.id,
        reference: q.reference,
        status: q.status,
        editable: true,
        clientName: q.clientName,
        initialDraft: q.draft,
        manager: null,
        unshared: false,
        deliverables: q.deliverables ?? null,
        coupleShoot: q.coupleShoot ?? null,
        staff: true,
      }}
    />
  );
}
