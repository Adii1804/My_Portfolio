// Contact form handling
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contact-form');
    const statusDiv = document.getElementById('form-status');

    if (form) {
        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;

            // Show loading state
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            statusDiv.textContent = '';

            try {
                const formData = new FormData(form);
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Success
                    statusDiv.innerHTML = '<p style="color: var(--accent-primary); font-weight: 500;">✓ Message sent successfully! I\'ll get back to you soon.</p>';
                    form.reset();
                } else {
                    // Error
                    statusDiv.innerHTML = '<p style="color: #ff6b6b; font-weight: 500;">✗ Oops! Something went wrong. Please try again.</p>';
                }
            } catch (error) {
                statusDiv.innerHTML = '<p style="color: #ff6b6b; font-weight: 500;">✗ Network error. Please check your connection and try again.</p>';
            } finally {
                // Reset button
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});
