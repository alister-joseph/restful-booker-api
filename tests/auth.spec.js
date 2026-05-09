const { test, expect } = require ('@playwright/test')

test ('Generate authentication token', async ({request}) => {
    const credentials = {
        username: 'admin',
        password: 'password123'
    };
    const response = await request.post('/auth', {
        data: credentials
    });

    //Validate status
    expect(response.status()).toBe(200);

    //Get response body
    const result = await response.json();

    //Validate token exists
    expect(result).toHaveProperty('token');
    expect(result.token).toBeTruthy();

    console.log('Token Generated:', result.token);
    });