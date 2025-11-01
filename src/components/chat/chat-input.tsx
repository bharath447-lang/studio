import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Paperclip, SendHorizonal } from "lucide-react";
import React from 'react';

export function ChatInput() {
  const [input, setInput] = React.useState('');
  
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const handleSend = () => {
    if (input.trim()) {
        console.log("Sending message:", input);
        // Add logic to call AI and update chat state
        setInput('');
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
    }
  }

  return (
    <div className="border-t bg-card p-4">
      <div className="relative">
        <Textarea
          placeholder="Ask a question about your documents..."
          className="max-h-40 min-h-12 w-full resize-none rounded-lg border-2 border-input p-3 pr-24"
          rows={1}
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 gap-1">
            <Button type="button" size="icon" variant="ghost">
                <Paperclip className="h-5 w-5" />
                <span className="sr-only">Attach file</span>
            </Button>
            <Button type="submit" size="icon" onClick={handleSend} disabled={!input.trim()}>
                <SendHorizonal className="h-5 w-5" />
                <span className="sr-only">Send</span>
            </Button>
        </div>
      </div>
       <p className="mt-2 text-center text-xs text-muted-foreground">
        SourceMind can make mistakes. Consider checking important information.
      </p>
    </div>
  );
}
