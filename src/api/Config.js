export default {
  'development-local-stag': {
    API_URL: '/api',
    AUTH_URL: '/api/auth',
    API_CONSUMER: '/api',
  },
  get 'production-local-stag'() {
    return this['development-local-stag'];
  },
  get 'test-local-stag'() {
    return this['development-local-stag'];
  },
};
