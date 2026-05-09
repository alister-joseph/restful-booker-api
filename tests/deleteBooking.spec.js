const { test, expect } =require ('@playwright/test');

test ('Delete booking', async ({request}) => {

    //Step1: Get token
    const authResponse = await request.post('/auth', {
        data: {
            username: 'admin',
            password: 'password123'
        },
    });
    const { token } = await authResponse.json();

    //Step2: Create a booking to delete 
    const createResponse = await request.post('/booking', {
        data: {
            firstname: 'ToBeDeleted',
            lastname: 'User',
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

    console.log('Booking created with ID:', bookingid);

    //Step3: Delete the booking 
    const deleteResponse = await request.delete(`/booking/${bookingid}`, {
        headers: {
            'Cookie': `token=${token}`
        }
    });

    //Validate deletion (Restful-Booker returns 201 for Delete)
    expect(deleteResponse.status()).toBe(201);

    console.log('Booking deleted successfully');

    //Step4: Verify booking is actually gone
    const getResponse = await request.get(`/booking/${bookingid}`);

    //Should return 404 (Not Found)
    expect (getResponse.status()).toBe(404);

    console.log('Verified: Booking no longer exists');
});