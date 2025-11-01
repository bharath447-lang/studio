import type { Message } from "@/lib/data";
import { ChatMessages } from "./chat-messages";
import { ChatInput } from "./chat-input";

export function ChatInterface({ messages }: { messages: Message[] }) {
    // We'll manage chat state here, including user input and AI responses.
    // For now, it just passes down the initial messages.
  
  return (
    <div className="flex h-full flex-col">
      <ChatMessages messages={messages} />
      <ChatInput />
    </div>
  );
}
