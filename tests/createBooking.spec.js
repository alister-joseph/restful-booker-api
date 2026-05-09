const {test, expect} = require('@playwright/test')

test('Create new booking', async ({request}) => {
    const newBooking ={
        firstname: 'Alister',
        lastname: 'Joseph',
        totalprice: 250,
        depositpaid: true,
        bookingdates: {
            checkin: '2026-05-05',
            checkout: '2026-05-10'
        },
        additionalneeds: 'Breakfast'
    };
    
    const response = await request.post('/booking', {
        data: newBooking
    });

    //Validate status
    expect(response.status()).toBe(200);

    //Get response body
    const result = await response.json();

    //Validate response has booking ID
    expect(result).toHaveProperty('bookingid');
    expect(result.booking).toHaveProperty('firstname');

    console.log('New Booking Created:', result);
    
});