const { assert } = require('chai');

const BASE_URL = 'https://belajar-bareng.onrender.com';
// const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzY2MjQyMTY0LCJleHAiOjE3NjYyNDU3NjR9.dVTYmITOabdQSi87v9TV7vCuBEW1DVj_AQaYiY_Bfdw";


describe('Get List Users', function () {

  it('should return list of users', async function () {

    const response = await fetch(`${BASE_URL}/api/users`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${global.token}`
      }
    });
    const data = await response.json();

    // console.log('STATUS:', response.status);
    // console.log('BODY:', data);

    // Assert 1: Status Code
    assert.equal(response.status, 200, 'Status code harus 200');

    // Assert 2: Response Body
    assert.isArray(data.users, 'Users harus berupa array');
    assert.isNotEmpty(data.users, 'Users tidak kosong');

  });

});
