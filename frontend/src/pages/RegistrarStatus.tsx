import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function RegistrarStatus() {
  const location = useLocation();
  const navigate = useNavigate();
  const tipo = location.state?.tipo || 'pausa'; // tipo: pausa, descanso, espera, fim-viagem, fim-jornada
  const motoristaId = localStorage.getItem('motoristaId');
  const [mensagem, setMensagem] = useState('');

  const registrar = async () => {
    const isOnline = navigator.onLine;
    const precisaQR = tipo === 'fim-jornada' || tipo === 'fim-viagem';
    const data = new Date().toISOString();

    let placa = '';
    let latitude = '';
    let longitude = '';
    let observacao = '';

    if (precisaQR) {
      placa = prompt('Digite a placa (simulando leitura de QR Code):') || 'SEM-QR';
      try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 3000 })
        );
        latitude = pos.coords.latitude.toString();
        longitude = pos.coords.longitude.toString();
      } catch {
        observacao = 'Sem GPS';
      }
    }

    if (!placa) placa = 'SEM-QR';
    if (!latitude || !longitude) observacao += ' Sem localização';

    const payload = {
      motoristaId,
      tipo,
      data,
      placa,
      latitude,
      longitude,
      observacao: observacao.trim() || 'Registro normal',
    };

    if (isOnline) {
      const res = await fetch('http://localhost:3100/registros', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setMensagem('Registro enviado com sucesso!');
        setTimeout(() => navigate('/tipo-registro'), 2000);
      } else {
        setMensagem('Erro ao enviar registro.');
      }
    } else {
      localStorage.setItem('registroPendente', JSON.stringify(payload));
      setMensagem('Sem conexão. Registro salvo offline.');
    }
  };

  useEffect(() => {
    if (navigator.onLine) {
      const pendente = localStorage.getItem('registroPendente');
      if (pendente) {
        const dados = JSON.parse(pendente);
        fetch('http://localhost:3100/registros', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dados),
        }).then((res) => {
          if (res.ok) {
            localStorage.removeItem('registroPendente');
            alert('Registro offline enviado com sucesso!');
          }
        });
      }
    }
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Registrar: {tipo.toUpperCase()}</h2>
      <p>Deseja confirmar o registro de <strong>{tipo}</strong>?</p>
      <button onClick={registrar}>✅ Confirmar</button>{' '}
      <button onClick={() => navigate('/tipo-registro')}>🔙 Voltar</button>
      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}