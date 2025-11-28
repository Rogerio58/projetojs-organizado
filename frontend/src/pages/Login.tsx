import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [cpfInicio, setCpfInicio] = useState('');
  const [motorista, setMotorista] = useState<any>(null);
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const buscarMotorista = async (valor: string) => {
    setCpfInicio(valor);
    if (valor.length === 4) {
      const res = await fetch(`http://localhost:3100/motoristas/buscar/${valor}`);
      if (res.ok) {
        const dados = await res.json();
        setMotorista(dados);
        setErro('');
      } else {
        setMotorista(null);
        setErro('Motorista não encontrado');
      }
    } else {
      setMotorista(null);
      setErro('');
    }
  };

  const confirmar = () => {
  if (motorista) {
    localStorage.setItem('motoristaId', motorista.id);
    localStorage.setItem('motoristaNome', motorista.nome);
    navigate('/tipo-registro');
  }
};

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Login</h2>
      <input
        value={cpfInicio}
        onChange={e => buscarMotorista(e.target.value)}
        maxLength={4}
        placeholder="Digite os 4 primeiros dígitos do CPF"
      />
      {motorista && (
        <div>
          <p>{motorista.nome} ({motorista.cpf})</p>
          <button onClick={confirmar}>Confirmar</button>
        </div>
      )}
      {erro && <p style={{ color: 'red' }}>{erro}</p>}
    </div>
  );
}