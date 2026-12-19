import { useState } from 'react';

// Formulário controlado. O erro aparece junto do campo, com aria-invalid e foco
// (Problema 5 do relatório). O pai devolve null se cadastrou, ou { campo, mensagem }.
export default function FormConcessionaria({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [cidade, setCidade] = useState('');
  const [erro, setErro] = useState(null); // null ou { campo, mensagem }

  function handleSubmit(evento) {
    evento.preventDefault();
    const resultado = onCadastrar({ nome, cnpj, cidade });
    setErro(resultado);
    if (resultado) {
      document.getElementById(`conc-${resultado.campo}`)?.focus();
    } else {
      setNome('');
      setCnpj('');
      setCidade('');
    }
  }

  // Props comuns de um campo: liga o erro ao input para o leitor de tela.
  function ligarErro(campo) {
    const comErro = erro?.campo === campo;
    return {
      'aria-invalid': comErro ? 'true' : undefined,
      'aria-describedby': comErro ? `erro-${campo}` : undefined,
    };
  }

  function MensagemErro({ campo }) {
    if (erro?.campo !== campo) return null;
    return (
      <div id={`erro-${campo}`} className="text-danger small mt-1">
        Erro: {erro.mensagem}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="conc-nome" className="form-label">Nome</label>
        <input
          id="conc-nome"
          type="text"
          className="form-control"
          autoComplete="organization"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          {...ligarErro('nome')}
        />
        {MensagemErro({ campo: 'nome' })}
      </div>
      <div className="mb-3">
        <label htmlFor="conc-cnpj" className="form-label">CNPJ</label>
        <input
          id="conc-cnpj"
          type="text"
          className="form-control"
          inputMode="numeric"
          placeholder="00.000.000/0000-00"
          value={cnpj}
          onChange={(e) => setCnpj(e.target.value)}
          {...ligarErro('cnpj')}
        />
        {MensagemErro({ campo: 'cnpj' })}
      </div>
      <div className="mb-3">
        <label htmlFor="conc-cidade" className="form-label">Cidade</label>
        <input
          id="conc-cidade"
          type="text"
          className="form-control"
          autoComplete="address-level2"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
          {...ligarErro('cidade')}
        />
        {MensagemErro({ campo: 'cidade' })}
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar concessionária</button>
    </form>
  );
}
