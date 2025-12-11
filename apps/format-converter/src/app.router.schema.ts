import { z } from 'zod/v4';
import { FileExtensionSchema, type FileExtension } from '@format-converter/types/file';

export const ConvertDocumentInputSchema = z.object({
  to: FileExtensionSchema,
});

export const ConvertDocumentOutputSchema = z.file();

export type ConvertDocumentInput = z.infer<typeof ConvertDocumentInputSchema> & { file: Bun.BunFile };
export type ConvertDocumentOutput = z.infer<typeof ConvertDocumentOutputSchema>;
