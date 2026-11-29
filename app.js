document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('briefingForm');
    const submitBtn = document.getElementById('submitBtn');
    const toast = document.getElementById('toast');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload

            // 1. Change button to loading state
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = `
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-brand-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                ENCRYPTING...
            `;
            submitBtn.disabled = true;

            // 2. Simulate network request (1.5 seconds)
            setTimeout(() => {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Reset form fields
                form.reset();

                // 3. Show the tactical toast notification
                toast.classList.remove('opacity-0', 'translate-y-10');
                toast.classList.add('opacity-100', 'translate-y-0');

                // 4. Hide toast after 4 seconds
                setTimeout(() => {
                    toast.classList.add('opacity-0', 'translate-y-10');
                    toast.classList.remove('opacity-100', 'translate-y-0');
                }, 4000);

            }, 1500);
        });
    }
});
