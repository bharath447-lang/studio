import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Document } from "@/lib/data";
import { FileText, MoreVertical, Plus, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UploadDocumentDialog } from "./upload-document-dialog";

export function DocumentList({ documents }: { documents: Document[] }) {
  return (
    <div className="flex h-full flex-col bg-card">
      <div className="flex items-center justify-between p-4">
        <h2 className="font-headline text-lg font-semibold">Documents</h2>
        <UploadDocumentDialog>
            <Button variant="ghost" size="icon" className="h-8 w-8">
                <Plus className="h-4 w-4" />
                <span className="sr-only">Upload Document</span>
            </Button>
        </UploadDocumentDialog>
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-2 p-4 pt-0">
          {documents.length > 0 ? (
            documents.map((doc) => (
              <div key={doc.id} className="group flex items-center justify-between rounded-lg p-3 hover:bg-muted/50">
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileText className="h-6 w-6 shrink-0 text-muted-foreground" />
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate font-medium">{doc.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      Added on {doc.createdAt}
                    </p>
                  </div>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 opacity-0 transition-opacity group-hover:opacity-100">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))
          ) : (
            <div className="flex h-48 flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 text-center">
                <p className="text-sm text-muted-foreground">No documents yet.</p>
                <UploadDocumentDialog>
                    <Button variant="link" className="mt-2">Upload your first document</Button>
                </UploadDocumentDialog>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
