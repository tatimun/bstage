import { createRouter, providers } from '@backstage/plugin-auth-backend';
import { Router } from 'express';
import { PluginEnvironment } from '../types';

export default async function createPlugin(env: PluginEnvironment): Promise<Router> {
  const { microsoft } = providers;
  return await createRouter({
    config: env.config,
    logger: env.logger,
    database: env.database,
    discovery: env.discovery,
    providerFactories: {
      microsoft: microsoft.create({
        resolver: providers.resolvers.emailMatchingUserEntityName(),
      }),
    },
  });
}
