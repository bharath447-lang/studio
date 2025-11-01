'use client'

import React from 'react';
import { mockNotebooks } from "@/lib/data";
import type { Notebook } from "@/lib/data";
import { DocumentList } from "@/components/documents/document-list";
import { ChatInterface } from "@/components/chat/chat-interface";
import { Skeleton } from "@/components/ui/skeleton";

export default function NotebookPage({ params: paramsPromise }: { params: Promise<{ notebookId: string }> }) {
  const params = React.use(paramsPromise);
  const notebook = mockNotebooks.find(nb => nb.id === params.notebookId);

  if (!notebook) {
      // It's good practice to handle the case where notebook is loading or not found.
      // Since we are using mock data, we can assume it's found. 
      // If this were a real app, we would have a loading state.
      const isLoading = !notebook;
      if (isLoading) {
        return (
            <div className="flex h-full flex-col">
                <header className="border-b p-4">
                    <Skeleton className="h-7 w-48" />
                </header>
                <div className="flex-1 overflow-hidden">
                    <div className="grid h-full grid-cols-1 md:grid-cols-3">
                        <div className="h-full border-r p-4 space-y-2">
                            <Skeleton className="h-8 w-32" />
                            <Skeleton className="h-20 w-full" />
                            <Skeleton className="h-20 w-full" />
                        </div>
                        <div className="h-full md:col-span-2 p-4">
                            <Skeleton className="h-full w-full" />
                        </div>
                    </div>
                </div>
            </div>
        )
      }
      return <div className="p-8">Notebook not found.</div>
  }

  return (
    <div className="flex h-full flex-col">
      <header className="border-b bg-card p-4">
        <h1 className="font-headline text-xl font-bold">{notebook.name}</h1>
      </header>
      <div className="flex-1 overflow-hidden">
        <div className="grid h-full grid-cols-1 lg:grid-cols-[350px_1fr]">
          <div className="hidden h-full border-r lg:block">
             <DocumentList documents={notebook.documents} />
          </div>
          <div className="h-full">
            <ChatInterface messages={notebook.messages} />
          </div>
        </div>
      </div>
    </div>
  );
}
