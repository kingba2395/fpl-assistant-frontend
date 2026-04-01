import { useReducer, useEffect, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { api } from '../api/client';
import CaptainPicks from '../components/CaptainPicks';
import Transfers from '../components/Transfers';
import TopPlayers from '../components/TopPlayers';

// useReducer manages the async data-fetching lifecycle cleanly.
// A single dispatch replaces multiple useState calls for loading/error/data.
const initialState = { suggestions: null, loading: true, error: null };

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':   return { ...initialState, loading: true };
    case 'FETCH_SUCCESS': return { loading: false, error: null, suggestions: action.payload };
    case 'FETCH_ERROR':   return { loading: false, error: action.payload, suggestions: null };
    default:              return state;
  }
}

const TABS = [
  { id: 'captain',   label: 'Captain Picks' },
  { id: 'transfers', label: 'Transfers' },
  { id: 'top',       label: 'Top Players' },
];

export default function Dashboard() {
  const { logout } = useAuth();
  const [state, dispatch] = useReducer(reducer, initialState);
  const [tab, setTab] = useState('captain');

  // Team-linking state — re-fetching suggestions after a team is linked
  // demonstrates how state changes trigger side effects via useEffect dependency
  const [linkedTeamId, setLinkedTeamId] = useState('');
  const [teamInput, setTeamInput]       = useState('');
  const [teamError, setTeamError]       = useState('');

  // Notifications toggle — shows a simple optimistic UI update
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    dispatch({ type: 'FETCH_START' });
    api.getSuggestions()
      .then(data => dispatch({ type: 'FETCH_SUCCESS', payload: data }))
      .catch(err  => dispatch({ type: 'FETCH_ERROR',   payload: err.message }));
  }, [linkedTeamId]); // re-fetch whenever a team is linked

  async function handleLinkTeam(e) {
    e.preventDefault();
    setTeamError('');
    try {
      await api.updateTeam(teamInput);
      setLinkedTeamId(teamInput); // triggers useEffect re-fetch
    } catch (err) {
      setTeamError(err.message);
    }
  }

  async function handleToggleNotifications() {
    const next = !notifications;
    setNotifications(next); // optimistic update
    try {
      await api.updatePreferences(next);
    } catch {
      setNotifications(!next); // revert on failure
    }
  }

  const { suggestions, loading, error } = state;

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>FPL Assistant</h1>
        <div style={styles.headerActions}>
          <button style={styles.notifBtn} onClick={handleToggleNotifications}>
            {notifications ? '🔔 Alerts on' : '🔕 Alerts off'}
          </button>
          <button style={styles.logoutBtn} onClick={logout}>Sign out</button>
        </div>
      </header>

      {!linkedTeamId && (
        <div style={styles.teamBanner}>
          <p style={styles.teamPrompt}>Link your FPL team for personalised suggestions</p>
          <form onSubmit={handleLinkTeam} style={styles.teamForm}>
            <input
              style={styles.teamInput}
              placeholder="Your FPL team ID"
              value={teamInput}
              onChange={e => setTeamInput(e.target.value)}
              required
            />
            <button style={styles.teamBtn} type="submit">Link team</button>
          </form>
          {teamError && <p style={styles.error}>{teamError}</p>}
          <p style={styles.teamHint}>
            Find it in your FPL URL: fantasy.premierleague.com/entry/<strong>XXXXXX</strong>/history
          </p>
        </div>
      )}

      <nav style={styles.nav}>
        {TABS.map(t => (
          <button
            key={t.id}
            style={{ ...styles.tab, ...(tab === t.id ? styles.tabActive : {}) }}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main style={styles.main}>
        {loading && <p style={styles.status}>Loading suggestions…</p>}
        {error   && <p style={styles.error}>{error}</p>}
        {suggestions && (
          <>
            {tab === 'captain'   && <CaptainPicks picks={suggestions.captainPicks} gameweek={suggestions.gameweek} />}
            {tab === 'transfers' && <Transfers transfers={suggestions.transfers} />}
            {tab === 'top'       && <TopPlayers players={suggestions.topPlayers} />}
          </>
        )}
      </main>
    </div>
  );
}

const styles = {
  page:           { minHeight: '100vh', background: '#f0f4f8' },
  header:         { background: '#37003c', color: '#fff', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle:    { fontSize: '1.25rem' },
  headerActions:  { display: 'flex', gap: '0.75rem', alignItems: 'center' },
  notifBtn:       { background: 'transparent', border: '1px solid rgba(255,255,255,0.4)', color: '#fff', padding: '0.4rem 0.9rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' },
  logoutBtn:      { background: 'transparent', border: '1px solid rgba(255,255,255,0.4)', color: '#fff', padding: '0.4rem 0.9rem', borderRadius: '6px', cursor: 'pointer' },
  teamBanner:     { background: '#fff3cd', padding: '1rem 1.5rem', borderBottom: '1px solid #ffc107' },
  teamPrompt:     { fontWeight: 'bold', marginBottom: '0.5rem', color: '#37003c' },
  teamForm:       { display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' },
  teamInput:      { flex: 1, padding: '0.5rem 0.75rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.95rem', maxWidth: '240px' },
  teamBtn:        { padding: '0.5rem 1rem', background: '#37003c', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  teamHint:       { fontSize: '0.82rem', color: '#666' },
  nav:            { display: 'flex', background: '#fff', borderBottom: '2px solid #e0e0e0', padding: '0 1.5rem' },
  tab:            { padding: '0.75rem 1.25rem', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '0.95rem', color: '#555', borderBottom: '3px solid transparent', marginBottom: '-2px' },
  tabActive:      { color: '#37003c', borderBottomColor: '#37003c', fontWeight: 'bold' },
  main:           { padding: '1.5rem', maxWidth: '900px', margin: '0 auto' },
  status:         { textAlign: 'center', color: '#555', marginTop: '2rem' },
  error:          { color: '#c00', fontSize: '0.9rem' },
};
