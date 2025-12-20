const { assert } = require('chai');

const BASE_URL = 'https://belajar-bareng.onrender.com';
let token;

describe('Add new user', function () {

  // LOGIN SEBELUM TEST
  before(async function () {

     const payload = {
      username: "admin",
      password: "admin"
    };

    const response = await fetch(`${BASE_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    token = data.token;

    assert.isDefined(token, 'Token harus terisi');
  });

  it('should successfully add new user', async function () {

    const payload = {
      username: `UserTest_${Date.now()}`,
      age: 23
    };

    const response = await fetch(`${BASE_URL}/api/add-user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
        
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    // Assert 1: Status Code
    assert.equal(response.status, 201, 'Status code harus 201');
    // console.log('STATUS:', response.status);
    // console.log('BODY:', data);

    // Assert 2: Response Body
    assert.equal(data.username, payload.username);
    assert.include(data.message, payload.username);

  });


});
