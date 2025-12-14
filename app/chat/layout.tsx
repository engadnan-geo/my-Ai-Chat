import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getUserConversations } from "@/lib/chat-store";
import ChatSidebar from "@/components/chat-sidebar";

export default async function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {

    const hdrs = await headers();
  const session = await auth.api.getSession({
    headers: hdrs,
  });

  if (!session) redirect("/login");

  const conversations = await getUserConversations(session.user.id);

  return (
    <div className="flex h-screen">
      <ChatSidebar conversations={conversations} />
      <main className="flex-1">{children}</main>
    </div>
  );
}
