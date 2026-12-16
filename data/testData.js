const testData = {
  loginUsers: [
    {
      name: 'valid login',
      username: 'standard_user',
      password: 'secret_sauce',
      shouldLogin: true
    },
    {
      name: 'invalid username',
      username: 'invalid_user',
      password: 'wrong_password',
      shouldLogin: false
    },
    {
      name: 'invalid password',
      username: 'standard_user',
      password: 'wrong_password',
      shouldLogin: false
    }
  ],

  checkoutInfo: {
    firstName: 'Test',
    lastName: 'User',
    postalCode: '10001'
  }
};

module.exports = { testData };