const LABELS  = ['Captain', 'Vice Captain', 'Alt 1', 'Alt 2', 'Alt 3'];
const COLOURS = ['#00ff87', '#04f5ff', '#e8f5e9', '#e8f5e9', '#f9f9f9'];

export default function CaptainPicks({ picks = [], gameweek }) {
  if (!picks.length) return <p>No captain data available.</p>;

  return (
    <div>
      {gameweek && (
        <p style={styles.gw}>
          {gameweek.name} — Deadline: {new Date(gameweek.deadline).toLocaleString()}
        </p>
      )}
      {picks.map((p, i) => (
        <div key={p.playerId} style={{ ...styles.card, background: COLOURS[i] ?? '#fff' }}>
          <div style={styles.rank}>{LABELS[i] ?? `#${i + 1}`}</div>
          <div style={{ flex: 1 }}>
            <div style={styles.name}>
              {p.name}
              <span style={styles.teamBadge}>{p.teamShort}</span>
              {p.isDgw     && <span style={styles.dgwBadge}>DGW</span>}
              {p.isHomeNext && <span style={styles.homeBadge}>H</span>}
            </div>
            <div style={styles.meta}>
              {p.position} · Form: {p.form} · xGI: {p.recentXgi} · PPG: {p.pointsPerGame}
            </div>
            {p.upcomingFixtures?.length > 0 && (
              <div style={styles.fixtures}>{p.upcomingFixtures.join(' · ')}</div>
            )}
          </div>
          <div style={styles.score}>{p.score}</div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  gw:         { marginBottom: '1rem', color: '#555' },
  card:       { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '10px', marginBottom: '0.75rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  rank:       { fontWeight: 'bold', color: '#37003c', minWidth: '90px', fontSize: '0.85rem' },
  name:       { fontWeight: 'bold', fontSize: '1.05rem', color: '#37003c' },
  teamBadge:  { background: '#37003c', color: '#fff', borderRadius: '4px', padding: '1px 5px', fontSize: '0.75rem', marginLeft: '6px' },
  dgwBadge:   { background: '#ff6b35', color: '#fff', borderRadius: '4px', padding: '1px 5px', fontSize: '0.72rem', marginLeft: '4px' },
  homeBadge:  { background: '#37003c', color: '#00ff87', borderRadius: '4px', padding: '1px 5px', fontSize: '0.72rem', marginLeft: '4px' },
  meta:       { fontSize: '0.85rem', color: '#555', marginTop: '2px' },
  fixtures:   { fontSize: '0.8rem', color: '#777', marginTop: '2px' },
  score:      { marginLeft: 'auto', fontSize: '1.5rem', fontWeight: 'bold', color: '#37003c', minWidth: '40px', textAlign: 'right' },
};
