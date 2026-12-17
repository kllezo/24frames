import { NextResponse } from "next/server";
import { noStore, requireStudio, storageError } from "@/lib/studio/server/guard";
import { getQuote } from "@/lib/portal/store";

/* What the desk has done to a quote-builder quotation since it was filed —
   the agreed price, tailored deliverables and couple shoot — so the quote
   builder always shares the latest PDF. The desk quotation shares the
   commission's id. */
export async function GET(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireStudio();
  if (session instanceof NextResponse) return session;
  const { id } = await ctx.params;
  try {
    const q = await getQuote(id);
    if (!q) return noStore(NextResponse.json({ desk: null }));
    return noStore(
      NextResponse.json({
        desk: {
          status: q.status,
          finalPrice: q.finalPrice,
          deliverables: q.deliverables ?? null,
          coupleShoot: q.coupleShoot ?? null,
          updatedAt: q.updatedAt,
        },
      }),
    );
  } catch (err) {
    return storageError(err);
  }
}
