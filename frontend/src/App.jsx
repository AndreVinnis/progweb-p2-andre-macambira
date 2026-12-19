import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormConcessionaria from './components/FormConcessionaria.jsx';
import ListaConcessionarias from './components/ListaConcessionarias.jsx';
import { concessionariasIniciais, veiculosIniciais } from './data/concessionarias.js';
import {
  ErroDeCampo,
  prepararConcessionaria,
} from './services/concessionariaRegras.js';

export default function App() {
  // O estado mora aqui porque o formulário e a lista precisam dele: o App é o pai comum.
  const [concessionarias, setConcessionarias] = useState(concessionariasIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }

  // Devolve null se cadastrou, ou { campo, mensagem } para o formulário marcar o campo.
  function cadastrar(campos) {
    try {
      const dados = prepararConcessionaria(campos);
      if (concessionarias.some((c) => c.cnpj === dados.cnpj)) {
        throw new ErroDeCampo('cnpj', 'Já existe uma concessionária com este CNPJ.');
      }
      const id = Math.max(0, ...concessionarias.map((c) => c.id)) + 1;
      // Nunca altere o array do estado: crie um novo, com o item no fim.
      setConcessionarias([...concessionarias, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `concessionária ${dados.nome} cadastrada.` });
      return null;
    } catch (e) {
      if (!(e instanceof ErroDeCampo)) throw e;
      setAviso({ tipo: 'erro', texto: e.message });
      return { campo: e.campo, mensagem: e.message };
    }
  }

  function remover(concessionaria) {
    // Problema 4: avisa ANTES, sem pedir confirmação de algo que será recusado.
    const vinculados = veiculosIniciais.filter(
      (v) => v.concessionariaId === concessionaria.id,
    ).length;
    if (vinculados > 0) {
      setAviso({
        tipo: 'erro',
        texto: `${concessionaria.nome} tem ${vinculados} veículo(s) vinculado(s) e não pode ser removida.`,
      });
      return;
    }
    // Problema 3: a confirmação diz o que será apagado.
    if (!confirm(`Remover a concessionária ${concessionaria.nome} (${concessionaria.cidade})?`)) return;
    setConcessionarias(concessionarias.filter((c) => c.id !== concessionaria.id));
    setAviso({ tipo: 'sucesso', texto: `concessionária ${concessionaria.nome} removida.` });
  }

  return (
    <>
      <Cabecalho
        titulo="Concessionárias"
        subtitulo="Cadastre as lojas e acompanhe o estoque de veículos"
      />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Nova concessionária</h2>
              </div>
              <div className="card-body">
                <FormConcessionaria onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Concessionárias ({concessionarias.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaConcessionarias concessionarias={concessionarias} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
