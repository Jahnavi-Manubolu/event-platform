// registration.js

export async function registerForEvent(eventId, token) {
  const res = await fetch('http://localhost:5000/api/registrations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({ eventId })
  });
  return res.json();
}

export async function fetchMyRegistrations(token) {
  const res = await fetch('http://localhost:5000/api/registrations/user', {
    headers: {
      'Authorization': 'Bearer ' + token
    }
  });
  return res.json();
}
