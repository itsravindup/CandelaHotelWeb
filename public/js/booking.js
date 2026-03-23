/* 
    Candela Hotel - Booking Persistence & Validation
*/

document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('event-booking-form');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic Validation
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const eventType = document.getElementById('event-type').value;
            const date = document.getElementById('date').value;
            
            if (!name || !phone || !eventType || !date) {
                alert('Please fill in all required fields.');
                return;
            }

            // Phone number basic validation (+94 or 10 digits)
            const phoneRegex = /^(?:\+94|0)\d{9}$/;
            if (!phoneRegex.test(phone)) {
                alert('Please enter a valid Sri Lankan phone number.');
                return;
            }

            alert('Thank you for your inquiry! We will contact you soon.');
            bookingForm.reset();
            
            // Future: Integrate EmailJS here
            // emailjs.sendForm('service_id', 'template_id', bookingForm);
        });
    }
});
