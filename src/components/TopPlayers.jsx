const POSITION_COLOURS = { GKP: '#607d8b', DEF: '#1565c0', MID: '#2e7d32', FWD: '#c62828' };

export default function TopPlayers({ players = [] }) {
  if (!players.length) return <p>No player data available.</p>;

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={styles.table}>
        <thead>
          <tr>
            {['#', 'Player', 'Pos', 'Team', 'Price', 'Form', 'xGI', 'PPG', 'Score'].map(h => (
              <th key={h} style={styles.th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {players.map((p, i) => (
            <tr key={p.playerId} style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
              <td style={styles.td}>{i + 1}</td>
              <td style={styles.tdName}>
                {p.name}
                {p.isDgw && <span style={styles.dgwBadge}>DGW</span>}
              </td>
              <td style={styles.td}>
                <span style={{ ...styles.pos, background: POSITION_COLOURS[p.position] ?? '#999' }}>
                  {p.position}
                </span>
              </td>
              <td style={styles.td}>{p.teamShort}</td>
              <td style={styles.td}>£{p.price}m</td>
              <td style={styles.td}>{p.form}</td>
              <td style={styles.td}>{p.recentXgi}</td>
              <td style={styles.td}>{p.pointsPerGame}</td>
              <td style={{ ...styles.td, fontWeight: 'bold', color: '#37003c' }}>{p.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  table:    { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  th:       { padding: '0.75rem 1rem', textAlign: 'left', background: '#37003c', color: '#fff', fontSize: '0.85rem' },
  td:       { padding: '0.65rem 1rem', fontSize: '0.9rem', color: '#333' },
  tdName:   { padding: '0.65rem 1rem', fontSize: '0.9rem', fontWeight: '500', color: '#37003c' },
  rowEven:  { background: '#fff' },
  rowOdd:   { background: '#f9f9f9' },
  pos:      { color: '#fff', borderRadius: '4px', padding: '2px 6px', fontSize: '0.75rem' },
  dgwBadge: { background: '#ff6b35', color: '#fff', borderRadius: '4px', padding: '1px 5px', fontSize: '0.72rem', marginLeft: '6px' },
};
