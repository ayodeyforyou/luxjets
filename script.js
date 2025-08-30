// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(7px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Adjust for fixed header height
                behavior: 'smooth'
            });
        }
    });
});

// Custom Notification/Alert Modal
function showNotification(message, type = 'info') {
    const modalId = 'custom-notification-modal';
    let modal = document.getElementById(modalId);

    if (!modal) {
        modal = document.createElement('div');
        modal.id = modalId;
        modal.classList.add('notification-modal', `notification-${type}`);
        modal.innerHTML = `
            <div class="notification-content">
                <p>${message}</p>
                <button class="notification-close-btn">&times;</button>
            </div>
        `;
        document.body.appendChild(modal);

        const closeBtn = modal.querySelector('.notification-close-btn');
        closeBtn.addEventListener('click', () => {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => modal.remove(), 300);
            }
        });
    } else {
        modal.querySelector('p').textContent = message;
        modal.className = `notification-modal notification-${type}`;
        modal.style.animation = 'slideIn 0.3s ease';
    }
}

// Open Login Modal
const loginBtn = document.querySelector('.login-btn');
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        showLoginModal();
    });
}

function showLoginModal() {
    const modalId = 'login-modal';
    let modal = document.getElementById(modalId);

    if (!modal) {
        modal = document.createElement('div');
        modal.id = modalId;
        modal.classList.add('login-modal');
        modal.innerHTML = `
            <div class="modal-content glass-card">
                <span class="modal-close-btn">&times;</span>
                <h3>Login to your account</h3>
                <form id="login-form">
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" required>
                    </div>
                    <button type="submit" class="submit-btn glass-btn">Login</button>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.style.display = 'flex';

    const closeBtn = modal.querySelector('.modal-close-btn');
    closeBtn.addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        }
    });

    // Handle form submission with validation
    const form = modal.querySelector('#login-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.email.value;
        const password = form.password.value;

        if (email === '' || password === '') {
            showNotification('Please fill in all fields.', 'error');
            return;
        }

        // Simulate login process
        console.log(`Attempting to log in with email: ${email}`);
        showNotification('Login successful!', 'success');
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('LuxJets - Premium Private Jet Rentals');
    console.log('Website initialized successfully');

    // Attach event listener for "Book Now" buttons
    const bookNowBtns = document.querySelectorAll('.jet-card .glass-btn');
    if (bookNowBtns.length > 0) {
        bookNowBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const jetName = e.target.closest('.jet-card').querySelector('h3').textContent;
                showNotification(`Booking a flight with the ${jetName}. You'll be redirected to the booking page shortly.`);
            });
        });
    }

    // Attach event listener for "Find My Jet" button
    const findJetBtn = document.querySelector('.find-jet-btn');
    if (findJetBtn) {
        findJetBtn.addEventListener('click', () => {
            const departure = document.querySelector('input[placeholder="Departure Location"]').value;
            const destination = document.querySelector('input[placeholder="Destination Location"]').value;
            if (departure.length === 0 || destination.length === 0) {
                showNotification('Please enter both a departure and destination location.', 'error');
            } else {
                showNotification(`Searching for flights from ${departure} to ${destination}...`);
            }
        });
    }

    // Attach event listener for "Show All Aircrafts" button
    const showAllBtn = document.querySelector('.show-all-btn');
    if (showAllBtn) {
        showAllBtn.addEventListener('click', () => {
            showNotification('Redirecting to the full fleet page...');
        });
    }
});
