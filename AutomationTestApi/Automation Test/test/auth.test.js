const { assert } = require('chai');
// const Ajv = require('ajv');

const BASE_URL = 'https://belajar-bareng.onrender.com';

// variable global token
let authToken;

describe('Test Login', function () {

  it('should login successfully and return token', async function () {

    const payload = {
      username: "admin",
      password: "admin"
    };

    const response = await fetch(`${BASE_URL}/api/login`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${global.token}`
       },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    // console.log('REQUEST:', payload);
    // console.log('STATUS:', response.status);
    // console.log('BODY:', data);

    // Assert status code
    assert.equal(response.status, 200);

    // Assert token exist
    assert.property(data, 'token');
    assert.isString(data.token);

    // Simpan token
    // console.log('TOKEN:', data.token);
    authToken = data.token;    
  });

  // export token agar bisa dipakai test lain
  after(function () {
    global.token = authToken;
  });

});
