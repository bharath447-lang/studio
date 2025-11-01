import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockUser } from "@/lib/data";
import { BrainCircuit, Copy, ThumbsDown, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function parseCitations(content: string) {
    const citationRegex = /\[(\d+)\]/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = citationRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
            parts.push(content.substring(lastIndex, match.index));
        }
        parts.push(
            <sup key={match.index} className="mx-0.5 rounded-full bg-primary/20 px-1.5 py-0.5 text-xs font-semibold text-primary">
                {match[1]}
            </sup>
        );
        lastIndex = citationRegex.lastIndex;
    }

    if (lastIndex < content.length) {
        parts.push(content.substring(lastIndex));
    }

    return parts;
}


export function ChatMessages({ messages }: { messages: Message[] }) {
  return (
    <ScrollArea className="flex-1">
      <div className="p-4 space-y-6 md:p-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex items-start gap-4",
              message.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            {message.role === "assistant" && (
              <Avatar className="h-8 w-8 border">
                 <div className="flex h-full w-full items-center justify-center bg-muted">
                    <BrainCircuit className="h-5 w-5 text-foreground" />
                 </div>
              </Avatar>
            )}
            <div
              className={cn(
                "max-w-2xl rounded-lg px-4 py-3 shadow-sm",
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card"
              )}
            >
              <p className="text-sm leading-relaxed">
                  {message.role === 'assistant' ? parseCitations(message.content) : message.content}
              </p>

              {message.role === "assistant" && (
                <div className="mt-4 flex items-center gap-2 border-t pt-3">
                    {message.citations && message.citations.length > 0 && (
                        <span className="text-xs text-muted-foreground">Sources:</span>
                    )}
                    {message.citations?.map((citation, index) => (
                        <Popover key={index}>
                            <PopoverTrigger asChild>
                                <button className="flex h-6 w-6 items-center justify-center rounded-full border bg-card text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                                    {index + 1}
                                </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-96">
                                <h4 className="font-semibold text-sm">Source: {citation.sourceId}</h4>
                                <p className="mt-2 text-sm text-muted-foreground italic">
                                    "{citation.passage}"
                                </p>
                            </PopoverContent>
                        </Popover>
                    ))}
                    <div className="flex-grow" />
                    <Button variant="ghost" size="icon" className="h-7 w-7"><ThumbsUp className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7"><ThumbsDown className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7"><Copy className="h-4 w-4" /></Button>
                </div>
              )}
            </div>
            {message.role === "user" && (
              <Avatar className="h-8 w-8">
                <AvatarImage src={mockUser.avatarUrl} />
                <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
