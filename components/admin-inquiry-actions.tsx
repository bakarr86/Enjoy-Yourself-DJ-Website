"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { INQUIRY_STATUSES, type InquiryStatus } from "@/features/bookings/booking-schema";

type ActionState = { type: "idle" | "saving" | "success" | "error"; message?: string };

export function AdminInquiryActions({
  referenceCode,
  currentStatus,
}: {
  referenceCode: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<InquiryStatus>(
    INQUIRY_STATUSES.includes(currentStatus as InquiryStatus)
      ? (currentStatus as InquiryStatus)
      : "new",
  );
  const [state, setState] = useState<ActionState>({ type: "idle" });

  async function updateStatus() {
    setState({ type: "saving", message: "Saving status…" });
    const response = await fetch(`/api/admin/inquiries/${encodeURIComponent(referenceCode)}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const result = (await response.json()) as { ok?: boolean; error?: { message?: string } };
    if (!response.ok || !result.ok) {
      setState({ type: "error", message: result.error?.message ?? "Status was not saved." });
      return;
    }
    setState({ type: "success", message: "Status saved." });
    router.refresh();
  }

  async function addNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ type: "saving", message: "Adding note…" });
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = data.get("body");
    const response = await fetch(`/api/admin/inquiries/${encodeURIComponent(referenceCode)}/notes`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ body }),
    });
    const result = (await response.json()) as { ok?: boolean; error?: { message?: string } };
    if (!response.ok || !result.ok) {
      setState({ type: "error", message: result.error?.message ?? "Note was not saved." });
      return;
    }
    form.reset();
    setState({ type: "success", message: "Private note added." });
    router.refresh();
  }

  return (
    <aside className="admin-actions-panel">
      <div>
        <label htmlFor="inquiry-status">Inquiry status</label>
        <select id="inquiry-status" value={status} onChange={(event) => setStatus(event.target.value as InquiryStatus)}>
          {INQUIRY_STATUSES.map((value) => <option value={value} key={value}>{value.replaceAll("_", " ")}</option>)}
        </select>
        <button className="button button-primary" type="button" onClick={updateStatus} disabled={state.type === "saving"}>Update status</button>
      </div>
      <form onSubmit={addNote}>
        <label htmlFor="private-note">Private note</label>
        <textarea id="private-note" name="body" rows={5} maxLength={2000} required placeholder="Call details, preferences, or next follow-up…" />
        <button className="button button-quiet" type="submit" disabled={state.type === "saving"}>Add note</button>
      </form>
      {state.message && <p className={`admin-action-message ${state.type}`} role="status">{state.message}</p>}
    </aside>
  );
}
