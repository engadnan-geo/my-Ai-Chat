"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Send, Bot, User, AlertCircle, RotateCcw } from "lucide-react";
import { UIMessage } from "ai";
import { Streamdown } from "streamdown";

interface ChatProps {
  conversationId: string;
  initialMessages?: UIMessage[];
  conversationTitle?: string;
}

export default function Chat({
  conversationId,
  initialMessages = [],
  conversationTitle,
}: ChatProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error, stop } = useChat({
    id: conversationId,
    messages: initialMessages,
    transport: new DefaultChatTransport({
      api: "/api/chat",
      prepareSendMessagesRequest({ messages, id }) {
        return {
          body: {
            message: messages[messages.length - 1],
            id,
          },
        };
      },
    }),
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex p-4">
      <Card className="w-full max-w-5xl h-[90vh] flex flex-col">

        {/* Header */}
        <div className="border-b px-6 py-4 bg-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-9 w-9">
              <AvatarImage src={session.user.image || ""} />
              <AvatarFallback className="bg-rose-500 text-white">
                {session.user.name?.[0] || "U"}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="font-semibold text-lg">
                {conversationTitle || "New Conversation"}
              </h1>
              <p className="text-sm text-muted-foreground">
                Chat with AI Assistant
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={() => router.push("/dashboard")}
          >
            Back to Dashboard
          </Button>
        </div>

        {/* Messages */}
        <CardContent className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div className="flex gap-3 max-w-xl">
                  <Avatar className="h-7 w-7 shrink-0">
                    {message.role === "user" ? (
                      <AvatarFallback className="bg-rose-500 text-white">
                        <User className="h-3 w-3" />
                      </AvatarFallback>
                    ) : (
                      <AvatarFallback className="bg-muted">
                        <Bot className="h-3 w-3" />
                      </AvatarFallback>
                    )}
                  </Avatar>

                  <div
                    className={`rounded-xl px-4 py-3 text-sm ${
                      message.role === "user"
                        ? "bg-rose-500 text-white"
                        : "bg-muted"
                    }`}
                  >
                    {message.parts.map(
                      (part, i) =>
                        part.type === "text" && (
                          <Streamdown key={i}>{part.text}</Streamdown>
                        )
                    )}
                  </div>
                </div>
              </div>
            ))}

            {error && (
              <div className="text-red-600 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Something went wrong
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </CardContent>

        {/* Input */}
        <div className="border-t p-4 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!input.trim()) return;
              sendMessage({ text: input });
              setInput("");
            }}
            className="max-w-3xl mx-auto flex gap-3"
          >
            <input
              className="flex-1 border rounded-lg px-3 py-2"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button type="submit">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
