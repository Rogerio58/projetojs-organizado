import React, { useState, useEffect } from 'react';

export default function Registro() {
  const [mensagem, setMensagem] = useState('');
  const motoristaId = localStorage.getItem('motoristaId');

  const registrarViagem = async () => {
    const res = await fetch('http://localhost:3100/viagens', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        motoristaId,
        data: new Date().toISOString(),
        origem: 'automático',
        destino: 'automático',
      }),
    });

    if (res.ok) {
      setMensagem('Viagem registrada com sucesso!');
    } else {
      setMensagem('Erro ao registrar viagem.');
    }
  };

  useEffect(() => {
    registrarViagem();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Registro de Viagem</h2>
      <p>{mensagem || 'Registrando viagem...'}</p>
    </div>
  );
}