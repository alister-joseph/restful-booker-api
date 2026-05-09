const { test, expect } = require('@playwright/test');

// Test 1: Authentication with wrong password
test('Auth fails with invalid credentials', async ({ request }) => {
    const response = await request.post('/auth', {
        data: {
            username: 'wronguser',
            password: 'wrongPassword'
        }
    });

    const result = await response.json();
    
    expect(result).toHaveProperty('reason');
    
    console.log('Auth failure handled correctly:', result);
});

// Test 2: Get booking with invalid ID
test('Get booking with non-existent ID returns 404', async ({ request }) => {
    const invalidId = 9999999;
    const response = await request.get(`/booking/${invalidId}`);

    expect(response.status()).toBe(404);

    console.log('Invalid booking ID handled correctly');
});

// Test 3: Update booking WITHOUT token
test('Update fails without authentication token', async ({ request }) => {
    // Create a booking first
    const createResponse = await request.post('/booking', {
        data: {
            firstname: 'Test',
            lastname: 'User',
            totalprice: 100,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-05-06',
                checkout: '2026-05-09'
            },
            additionalneeds: 'Breakfast'
        }
    });
    const { bookingid } = await createResponse.json();

    // Try to update WITHOUT token
    const updateResponse = await request.put(`/booking/${bookingid}`, {
        data: {
            firstname: 'Invalid',
            lastname: 'Attempt',
            totalprice: 200,
            depositpaid: false,
            bookingdates: {
                checkin: '2026-05-07',
                checkout: '2026-05-09'
            },
            additionalneeds: 'Lunch'
        }
    });

    expect(updateResponse.status()).toBe(403);

    console.log('Unauthorized update blocked correctly');
});

// Test 4: Delete booking WITHOUT token
test('Delete fails without authentication token', async ({ request }) => {
    // Create a booking first
    const createResponse = await request.post('/booking', {
        data: {
            firstname: 'Test',
            lastname: 'User',
            totalprice: 500,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-05-07',
                checkout: '2026-05-09'
            },
            additionalneeds: 'Breakfast'
        }
    });
    const { bookingid } = await createResponse.json();

    // Try to delete WITHOUT token
    const deleteResponse = await request.delete(`/booking/${bookingid}`);

    expect(deleteResponse.status()).toBe(403);

    console.log('Unauthorized delete blocked correctly');
});