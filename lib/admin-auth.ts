import { redirect } from "next/navigation";
import { getChatGPTUser, requireChatGPTUser, type ChatGPTUser } from "@/app/chatgpt-auth";

const DEFAULT_OWNER_EMAIL = "bakarr19861@gmail.com";

function allowedOwnerEmails() {
  const configured = process.env.ADMIN_EMAILS ?? DEFAULT_OWNER_EMAIL;
  return configured
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isOwnerEmail(email: string) {
  return allowedOwnerEmails().includes(email.trim().toLowerCase());
}

export async function requireOwner(returnTo: string): Promise<ChatGPTUser> {
  const user = await requireChatGPTUser(returnTo);
  if (!isOwnerEmail(user.email)) redirect("/");
  return user;
}

export async function getAuthorizedOwner(): Promise<ChatGPTUser | null> {
  const user = await getChatGPTUser();
  if (!user || !isOwnerEmail(user.email)) return null;
  return user;
}
