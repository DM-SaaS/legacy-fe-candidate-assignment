import { useEffect, useState } from 'react';

type Entry = { ts: number; address: string; message: string; signature: string };

function loadHistory(): Entry[] {
  try {
    return JSON.parse(localStorage.getItem('signer:history') || '[]');
  } catch {
    return [];
  }
}

export default function History() {
  const [rows, setRows] = useState<Entry[]>(loadHistory());

  useEffect(() => {
    const refresh = () => setRows(loadHistory());

    window.addEventListener('signer:history-changed', refresh as EventListener);

    window.addEventListener('focus', refresh);

    return () => {
      window.removeEventListener('signer:history-changed', refresh as EventListener);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  if (!rows.length) return <p>No messages yet.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Time</th>
          <th>Address</th>
          <th>Message</th>
          <th>Signature</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.ts}>
            <td>{new Date(r.ts).toLocaleString()}</td>
            <td><code>{r.address}</code></td>
            <td style={{ maxWidth: 360, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={r.message}>
              {r.message}
            </td>
            <td style={{ maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={r.signature}>
              <code>{r.signature}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
