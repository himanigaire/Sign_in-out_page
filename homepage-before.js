document.addEventListener('DOMContentLoaded', () => {
  const authModal      = document.getElementById('authModal');
  const loginBtn       = document.getElementById('loginBtn');
  const signupHeroBtn  = document.getElementById('signupHeroBtn'); // must exist or this stays null
  const closeModalBtn  = document.getElementById('closeModal');
  const loginForm      = document.getElementById('loginForm');
  const signupForm     = document.getElementById('signupForm');
  const showSignupLink = document.getElementById('showSignup');
  const showLoginLink  = document.getElementById('showLogin');

  // Hidden by default via CSS; keep in sync:
  authModal.style.display = 'none';

  // Open on Login (show login form)
  loginBtn.addEventListener('click', () => {
    loginForm.style.display  = 'flex';
    signupForm.style.display = 'none';
    authModal.style.display  = 'flex';
  });

  // Open on Hero CTA (show sign-up form), only if the element exists
  if (signupHeroBtn) {
    signupHeroBtn.addEventListener('click', (e) => {
      e.preventDefault(); // stop anchor jump
      signupForm.style.display = 'flex';
      loginForm.style.display  = 'none';
      authModal.style.display  = 'flex';
    });
  }

  // Close on ×
  closeModalBtn.addEventListener('click', () => {
    authModal.style.display = 'none';
  });

  // Close on backdrop click
  authModal.addEventListener('click', (e) => {
    if (e.target === authModal) authModal.style.display = 'none';
  });

  // Toggle to Sign-Up
  showSignupLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.style.display  = 'none';
    signupForm.style.display = 'flex';
  });

  // Toggle back to Login
  showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.style.display = 'none';
    loginForm.style.display  = 'flex';
  });
});
