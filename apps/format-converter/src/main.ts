import { AppModule } from './app.module';
import { config } from './config';
import appRouter from './app.router';
import { runServer, type ServerConfig } from '@format-converter/server/server';

runServer({
  config: config as ServerConfig,
  appModule: AppModule,
  appRouter,
});
