import { oc } from '@orpc/contract';
import { ConvertDocumentInputSchema, ConvertDocumentOutputSchema } from './app.router.schema';

const convert = oc
  .route({
    method: 'POST',
    path: '/convert',
    summary: 'Convert a file to a different format',
    tags: ['Format Converter'],
    description: 'Converts a file to a different format',
    spec: {
      requestBody: {
        content: {
          'multipart/form-data': {
            schema: {
              type: 'object',
              properties: {
                file: {
                  type: 'string',
                  format: 'binary',
                },
                to: {
                  type: 'string',
                  example: 'pdf',
                },
              },
            },
          },
        },
      },
    },
  })
  .input(ConvertDocumentInputSchema)
  .output(ConvertDocumentOutputSchema);

const router = {
  convert,
};

export default router;
