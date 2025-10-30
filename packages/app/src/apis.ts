import {
  createApiFactory,
  configApiRef,
  discoveryApiRef,
  oauthRequestApiRef,
  microsoftAuthApiRef,
  alertApiRef,
} from '@backstage/core-plugin-api';
import { AlertApiForwarder, MicrosoftAuth } from '@backstage/core-app-api';

export const apis = [
  createApiFactory({
    api: alertApiRef,
    deps: {},
    factory: () => new AlertApiForwarder(),
  }),
  createApiFactory({
    api: microsoftAuthApiRef,
    deps: { configApi: configApiRef, discoveryApi: discoveryApiRef, oauthRequestApi: oauthRequestApiRef },
    factory: ({ configApi, discoveryApi, oauthRequestApi }) =>
      MicrosoftAuth.create({
        configApi,
        discoveryApi,
        oauthRequestApi,
        provider: { id: 'microsoft' },
        defaultScopes: ['openid', 'offline_access', 'profile', 'email', 'User.Read'],
      }),
  }),
];
