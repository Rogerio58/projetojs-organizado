import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function TipoRegistro() {
  const navigate = useNavigate();
  const nome = localStorage.getItem('motoristaNome');

  const iniciarJornada = () => {
    navigate('/confirmar-registro', { state: { tipo: 'jornada' } });
  };

  const iniciarViagem = () => {
    navigate('/confirmar-registro', { state: { tipo: 'viagem' } });
  };

  const verHistorico = () => {
    navigate('/historico');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Olá, {nome}</h2>
      <p>Escolha o tipo de registro:</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '300px' }}>
        <button onClick={iniciarJornada}>🕒 Início de Jornada</button>
        <button onClick={iniciarViagem}>🚗 Início de Viagem</button>
        <button onClick={verHistorico}>📋 Ver Histórico</button>
        <button onClick={() => registrarStatus('espera')}>🕓 Espera</button>
<button onClick={() => registrarStatus('descanso')}>😴 Descanso</button>
<button onClick={() => registrarStatus('pausa')}>☕ Pausa</button>
<button onClick={() => registrarStatus('fim-viagem')}>🏁 Fim de Viagem</button>
<button onClick={() => registrarStatus('fim-jornada')}>🛑 Fim de Jornada</button>
      </div>
    </div>
  );
}