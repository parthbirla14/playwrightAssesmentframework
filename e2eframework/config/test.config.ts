export const TestConfig = {
  baseUrl: 'https://practicetestautomation.com',
  loginPagePath: '/practice-test-login/',
  validCredentials: {
    username: 'student',
    password: 'Password123'
  },
  invalidCredentials: {
    username: 'invalidUser',
    password: 'wrongPassword'
  },
  timeout: {
    default: 30000,
    navigation: 60000
  }
};