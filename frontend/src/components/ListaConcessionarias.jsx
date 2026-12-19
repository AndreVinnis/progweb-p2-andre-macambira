import ItemConcessionaria from './ItemConcessionaria.jsx';

export default function ListaConcessionarias({ concessionarias, onRemover }) {
  if (concessionarias.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhuma concessionária ainda. Cadastre a primeira no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Concessionárias cadastradas</caption>
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">CNPJ</th>
            <th scope="col">Cidade</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {concessionarias.map((c) => (
            <ItemConcessionaria key={c.id} concessionaria={c} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
