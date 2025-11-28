import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function ConfirmarRegistro() {
  const navigate = useNavigate();
  const location = useLocation();
  const tipo = location.state?.tipo || 'registro';

  const motoristaId = localStorage.getItem('motoristaId');
  const [mensagem, setMensagem] = useState('');

  const confirmar = async () => {
    let placa = '';
    let latitude = '';
    let longitude = '';
    let observacao = '';

    // Simulação no PC
    const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);

    if (isMobile) {
      // Aqui entraria a leitura real de QR Code e GPS
      placa = 'ABC1D23'; // Exemplo de leitura real
      // GPS real via navigator.geolocation
    } else {
      // Simulação no PC
      placa = 'SIMULADA-PC';
      latitude = '-25.4284';
      longitude = '-49.2733';
      observacao = 'Registro feito no PC sem QR Code nem GPS';
    }

    const endpoint = tipo === 'jornada' ? 'jornadas' : 'viagens';
    const payload =
      tipo === 'jornada'
        ? {
            motoristaId,
            dataInicio: new Date().toISOString(),
            placa,
            latitude,
            longitude,
            observacao,
          }
        : {
            motoristaId,
            data: new Date().toISOString(),
            origem: 'automático',
            destino: 'automático',
            placa,
            latitude,
            longitude,
            observacao,
          };

    const res = await fetch(`http://localhost:3100/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setMensagem('Registro realizado com sucesso!');
      setTimeout(() => navigate('/tipo-registro'), 2000);
    } else {
      setMensagem('Erro ao registrar.');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Confirmar {tipo === 'jornada' ? 'Início de Jornada' : 'Início de Viagem'}</h2>
      <p>Deseja confirmar o {tipo === 'jornada' ? 'início da jornada' : 'início da viagem'}?</p>
      <button onClick={confirmar}>✅ Confirmar</button>{' '}
      <button onClick={() => navigate('/tipo-registro')}>🔙 Retornar</button>
      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}