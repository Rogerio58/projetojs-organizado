import React, { useEffect, useState } from 'react';

export default function Historico() {
  const [registros, setRegistros] = useState<any[]>([]);
  const motoristaId = localStorage.getItem('motoristaId');

  useEffect(() => {
    const buscarHistorico = async () => {
      const resJornadas = await fetch(`http://localhost:3100/jornadas/motorista/${motoristaId}`);
      const resViagens = await fetch(`http://localhost:3100/viagens/motorista/${motoristaId}`);

      const jornadas = resJornadas.ok ? await resJornadas.json() : [];
      const viagens = resViagens.ok ? await resViagens.json() : [];

      const todos = [
        ...jornadas.map((j: any) => ({ tipo: 'Jornada', data: j.dataInicio, placa: j.placa, obs: j.observacao })),
        ...viagens.map((v: any) => ({ tipo: 'Viagem', data: v.data, placa: v.placa, obs: v.observacao })),
      ];

      const ordenado = todos.sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
      setRegistros(ordenado);
    };

    buscarHistorico();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Histórico de Registros</h2>
      {registros.length === 0 ? (
        <p>Nenhum registro encontrado.</p>
      ) : (
        <ul>
          {registros.map((r, i) => (
            <li key={i}>
              <strong>{r.tipo}</strong> - {new Date(r.data).toLocaleString()} - Placa: {r.placa || 'N/A'}<br />
              <em>{r.obs || 'Sem observações'}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}