import { formatarCnpj } from '../services/concessionariaRegras.js';

// Uma linha da tabela. Recebe UMA concessionária por props e só lê.
// Para remover, a linha AVISA o pai, chamando onRemover.
export default function ItemConcessionaria({ concessionaria, onRemover }) {
  return (
    <tr>
      <td>{concessionaria.nome}</td>
      <td className="text-nowrap">{formatarCnpj(concessionaria.cnpj)}</td>
      <td>{concessionaria.cidade}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(concessionaria)}
        >
          Remover
          <span className="visually-hidden"> {concessionaria.nome}</span>
        </button>
      </td>
    </tr>
  );
}
