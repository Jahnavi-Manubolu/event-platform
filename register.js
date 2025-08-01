document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  try {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, password }) // ✅ Correct syntax
    });

    const data = await res.json();

    if (res.ok) {
      alert('✅ Registered successfully!');
      window.location.href = 'login.html'; // ✅ Redirect to login
    } else {
      alert(`❌ ${data.msg}`);
      console.error('❌ Backend error response:', data);
    }
  } catch (error) {
    alert('❌ Server error. Check console.');
    console.error('❌ Fetch error:', error);
  }
});
