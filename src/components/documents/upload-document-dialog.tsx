import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { UploadCloud } from "lucide-react";
import React from "react";

export function UploadDocumentDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload Document</DialogTitle>
          <DialogDescription>
            Add PDF or TXT files to this notebook.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <div className="relative flex h-48 w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 text-center transition-colors hover:border-primary">
                <div className="space-y-2 text-muted-foreground">
                    <UploadCloud className="mx-auto h-10 w-10" />
                    <p>Drag & drop files here or click to browse</p>
                    <p className="text-xs">Supports: .pdf, .txt</p>
                </div>
                <Input type="file" className="absolute h-full w-full cursor-pointer opacity-0" multiple />
            </div>
        </div>
        <DialogFooter>
          <Button type="submit">Upload</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
