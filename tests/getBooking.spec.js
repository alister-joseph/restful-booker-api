const { test, expect } = require ('@playwright/test');

test('Get all booking IDs', async ({ request }) => {
    const response = await request.get('/booking');
    
    //Check status code
    expect (response.status()).toBe(200);

    //Get response body
    const bookings = await response.json();
    
    //Validate response is an array
    expect(Array.isArray(bookings)).toBeTruthy();

    //Validate array is not empty
    expect(bookings.length).toBeGreaterThan(0);

    //Print first 3 bookings to console
    console.log('First 3 bookings:', bookings.slice(0,3));

});

    test('Get specifc booking details by ID', async ({request}) => {
        const bookingId =1;

        //const response = await request.get('/booking/' + id + '/details');
        const response = await request.get(`/booking/${bookingId}`);

        //check status
        expect (response.status()).toBe(200);

        //Get response body
        const booking = await response.json();

        //Validate booking has required fields
        expect(booking).toHaveProperty('firstname');
        expect(booking).toHaveProperty('lastname');
        expect(booking).toHaveProperty('totalprice');
        expect(booking).toHaveProperty('bookingdates');

        //Print booking details
        console.log('Booking Details:', booking);

});