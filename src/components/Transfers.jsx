export default function Transfers({ transfers }) {
  if (!transfers) return <p>No transfer data available.</p>;

  const { pairs = [], bank } = transfers;

  return (
    <div>
      <p style={styles.budget}>Available budget: <strong>£{bank}m</strong></p>
      {pairs.length === 0 && (
        <p style={{ color: '#555' }}>No upgrades found within budget, or no team linked.</p>
      )}
      {pairs.map((pair, i) => (
        <div key={i} style={styles.card}>
          <div style={styles.row}>
            <div style={styles.out}>
              <div style={styles.label}>Transfer OUT</div>
              <div style={styles.playerName}>{pair.out.name}</div>
              <div style={styles.meta}>{pair.out.team} · {pair.out.position} · £{pair.out.price}m · Form: {pair.out.form}</div>
            </div>
            <div style={styles.arrow}>→</div>
            <div style={styles.in}>
              <div style={styles.label}>Transfer IN</div>
              <div style={styles.playerName}>{pair.in.name}</div>
              <div style={styles.meta}>{pair.in.team} · {pair.in.position} · £{pair.in.price}m · Form: {pair.in.form}</div>
            </div>
          </div>
          <div style={styles.footer}>
            <span>Budget after: £{pair.budgetAfter}m</span>
            <span style={styles.improvement}>
              +{(pair.in.score - pair.out.score).toFixed(2)} score improvement
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  budget:      { marginBottom: '1rem', color: '#555' },
  card:        { background: '#fff', borderRadius: '10px', padding: '1rem', marginBottom: '1rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  row:         { display: 'flex', alignItems: 'center', gap: '1rem' },
  out:         { flex: 1, background: '#fff5f5', padding: '0.75rem', borderRadius: '8px' },
  in:          { flex: 1, background: '#f0fff4', padding: '0.75rem', borderRadius: '8px' },
  arrow:       { fontSize: '1.5rem', color: '#37003c', fontWeight: 'bold' },
  label:       { fontSize: '0.72rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase', marginBottom: '4px' },
  playerName:  { fontWeight: 'bold', fontSize: '1rem', color: '#37003c' },
  meta:        { fontSize: '0.82rem', color: '#666', marginTop: '2px' },
  footer:      { display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.85rem', color: '#555' },
  improvement: { color: '#2e7d32', fontWeight: 'bold' },
};
