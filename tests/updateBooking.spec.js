const { test, expect } = require ('@playwright/test')

test('Update booking using PUT', async ({request}) => {
    //Step1: Get Authentication token
    const authResponse = await request.post('/auth', {
        data: {
            username: 'admin',
            password: 'password123'
        }
    });
    const { token } = await authResponse.json();

    //Step2: Create a booking first (so we have an ID to update)
    const createResponse = await request.post('/booking', {
        data:{
            firstname: 'Joseph',
            lastname: 'Alister',
            totalprice: 100,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-05-01',
                checkout: '2026-05-05'
            },
            additionalneeds: 'Breakfast'
        }
    });
    const { bookingid } = await createResponse.json();

    //Step3: Update the booking using PUT
    const updateResponse = await request.put(`/booking/${bookingid}`, {
        headers: {
            'Cookie': `token=${token}`
        },
        data: {
            firstname: 'Alister',
            lastname: 'Joseph',
            totalprice: 500,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-05-28',
                checkout: '2026-05-29'
            },
            additionalneeds: 'Lunch and Dinner'
        }
    });

    //Step4: Validate update
    expect(updateResponse.status()).toBe(200);

    const updatedBooking = await updateResponse.json();
    expect(updatedBooking.firstname).toBe('Alister');
    expect(updatedBooking.lastname).toBe('Joseph');
    expect(updatedBooking.totalprice).toBe(500);

    console.log('Updated Booking:', updatedBooking);
});

test ('Partial update booking using PATCH', async ({request}) => {
    //Step1: Get token
    const authResponse = await request.post('/auth', {
        data: {
            username: 'admin',
            password: 'password123'
        }
    });
    const {token} = await authResponse.json();

    //Step 2: Create a booking
    const createResponse = await request.post('/booking', {
        data: {
            firstname: 'John',
            lastname: 'Joseph',
            totalprice: 100,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-05-01',
                checkout: '2026-05-05'
            },
            additionalneeds: 'Breakfast'
            }
});
const {bookingid} = await createResponse.json();

//Step3: PATCH - Update only firstname and totalprice
const patchResponse = await request.patch(`/booking/${bookingid}`, {
    headers: {
        'Cookie': `token=${token}`
    },
    data: {
        firstname: 'Alister',
        totalprice: 999
    }
});

//Step4: Validate
expect (patchResponse.status()).toBe(200);

const updated = await patchResponse.json();

//Changed fields
expect(updated.firstname).toBe('Alister'),
expect(updated.totalprice).toBe(999);

//Unchanged fields (still original)
expect(updated.lastname).toBe('Joseph');
expect(updated.additionalneeds).toBe('Breakfast');

console.log('Patched Booking:', updated);
});