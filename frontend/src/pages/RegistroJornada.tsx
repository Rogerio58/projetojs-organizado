import React, { useEffect, useState } from 'react';

export default function RegistroJornada() {
  const [mensagem, setMensagem] = useState('');
  const motoristaId = localStorage.getItem('motoristaId');

  useEffect(() => {
    fetch('http://localhost:3100/jornadas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        motoristaId,
        dataInicio: new Date().toISOString(),
      }),
    }).then(res => {
      if (res.ok) {
        setMensagem('Jornada iniciada com sucesso!');
      } else {
        setMensagem('Erro ao iniciar jornada.');
      }
    });
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Registro de Jornada</h2>
      <p>{mensagem || 'Registrando jornada...'}</p>
    </div>
  );
}