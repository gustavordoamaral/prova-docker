'use client';

import { useEffect, useState } from 'react';

interface Item {
  id: number;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

const cell = { padding: '0.6rem 0.8rem', border: '1px solid #ccc' } as const;

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadItems() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/items');
      if (!res.ok) throw new Error(`Erro ${res.status} ao buscar itens`);
      setItems(await res.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <main style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1rem', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1>Itens</h1>
        <button onClick={loadItems} disabled={loading}>
          {loading ? 'Carregando...' : 'Atualizar'}
        </button>
      </header>

      {error && <p style={{ color: '#b00020' }}>{error}</p>}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f2f2f2', color: '#222' }}>
            {['ID', 'Nome', 'Descrição', 'Criado em'].map((h) => (
              <th key={h} style={{ ...cell, textAlign: 'left' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {!loading && !error && items.length === 0 && (
            <tr>
              <td colSpan={4} style={{ padding: '0.8rem', textAlign: 'center', color: '#777' }}>
                Nenhum item cadastrado.
              </td>
            </tr>
          )}
          {items.map((item) => (
            <tr key={item.id}>
              <td style={cell}>{item.id}</td>
              <td style={cell}>{item.name}</td>
              <td style={cell}>{item.description ?? '-'}</td>
              <td style={cell}>{new Date(item.createdAt).toLocaleString('pt-BR')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}