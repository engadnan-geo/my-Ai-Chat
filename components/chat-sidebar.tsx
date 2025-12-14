import Link from "next/link";
import { MessageSquare, Plus } from "lucide-react";

export default function ChatSidebar({
  conversations,
}: {
  conversations: { id: string; title: string }[];
}) {
  return (
    <aside className="w-64 bg-zinc-900 text-white flex flex-col">
      {/* New chat */}
      <div className="p-4 border-b border-zinc-800">
        <Link
          href="/chat"
          className="flex items-center gap-2 p-2 rounded hover:bg-zinc-800"
        >
          <Plus className="h-4 w-4" />
          New chat
        </Link>
      </div>

      {/* History */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {conversations.map((c) => (
          <Link
            key={c.id}
            href={`/chat/${c.id}`}
            className="flex items-center gap-2 p-2 rounded hover:bg-zinc-800 text-sm truncate"
          >
            <MessageSquare className="h-4 w-4 shrink-0" />
            {c.title || "New conversation"}
          </Link>
        ))}
      </div>
    </aside>
  );
}
