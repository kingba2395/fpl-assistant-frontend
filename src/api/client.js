// Centralised API client — all requests go through here.
// Auth token is read from localStorage so this module stays decoupled from React context.
// API Gateway validates the Cognito JWT on protected routes before it reaches Lambda.

const API_URL = import.meta.env.VITE_API_URL;

async function request(path, options = {}) {
  const token = localStorage.getItem('fpl_id_token');

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: token } : {}),
      ...options.headers,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  getSuggestions:      ()               => request('/suggestions'),
  getProfile:          ()               => request('/user/profile'),
  updateTeam:          (fplTeamId)      => request('/user/team', {
    method: 'PUT',
    body: JSON.stringify({ fplTeamId }),
  }),
  updatePreferences:   (notificationsEnabled) => request('/user/preferences', {
    method: 'PUT',
    body: JSON.stringify({ notificationsEnabled }),
  }),
};
