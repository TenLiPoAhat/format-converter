import type { AnyContractRouter } from '@orpc/contract';
import { NestFactory } from '@nestjs/core';
import type { Type } from '@nestjs/common';
import { OpenAPIGenerator, type OpenAPIGeneratorGenerateOptions } from '@orpc/openapi';
import { ZodToJsonSchemaConverter } from '@orpc/zod/zod4';
import { apiReference } from '@scalar/nestjs-api-reference';

export type ServerConfig = {
  server: {
    port: number;
  };
  openAPI: OpenAPIGeneratorGenerateOptions;
};

export interface ServeOptions {
  config: ServerConfig;
  appRouter: AnyContractRouter;
  appModule: Type<any>;
}

export async function runServer({ config, appModule, appRouter }: ServeOptions) {
  const app = await NestFactory.create(appModule, {
    bodyParser: false,
  });

  const spec = await generateOpenAPIDocument(appRouter, config.openAPI);
  app.use(
    '/docs',
    apiReference({
      content: spec,
      cdn: '/api-reference-cdn.js',
    }),
  );

  await app.listen(config.server.port);
  console.log(`Server is running on port ${config.server.port}`);
}

async function generateOpenAPIDocument(router: AnyContractRouter, options: OpenAPIGeneratorGenerateOptions) {
  const openapiGenerator = new OpenAPIGenerator({
    schemaConverters: [new ZodToJsonSchemaConverter()],
  });

  const spec = await openapiGenerator.generate(router, options);
  return spec;
}
