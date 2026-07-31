import styles from '../VisitaTecnica.module.css';

export type Passo1Data = {
  cliente: string;
  armador: string;
  embarcacao: string;
  localVisita: string;
  contatoAbordo: string;
  equipeOceanPact: string;
  data: string;
  kit: string;
};

type Props = {
  data: Passo1Data;
  onChange: (field: keyof Passo1Data, value: string) => void;
};

function Passo1Informacoes({ data, onChange }: Props) {
  const fields: { key: keyof Passo1Data; label: string; placeholder: string; type?: string }[] = [
    { key: 'cliente',         label: 'Cliente',          placeholder: 'Nome do cliente' },
    { key: 'armador',         label: 'Armador',          placeholder: 'Nome do armador' },
    { key: 'embarcacao',      label: 'Embarcação',        placeholder: 'Nome da embarcação' },
    { key: 'localVisita',     label: 'Local da Visita',  placeholder: 'Base / porto' },
    { key: 'contatoAbordo',   label: 'Contato a bordo',  placeholder: 'Nome do contato' },
    { key: 'equipeOceanPact', label: 'Equipe OceanPact', placeholder: 'Responsáveis pela visita' },
    { key: 'data',            label: 'Data',             placeholder: 'dd/mm/aaaa', type: 'date' },
  ];

  return (
    <div className={styles.card}>
      <div className={styles.formInner}>
        {fields.map((f) => (
          <div key={f.key} className={styles.formRow}>
            <span className={styles.formRowLabel}>{f.label}</span>
            <input
              className={styles.formRowInput}
              type={f.type ?? 'text'}
              placeholder={f.placeholder}
              value={data[f.key]}
              onChange={(e) => onChange(f.key, e.target.value)}
            />
          </div>
        ))}

        <div className={styles.textareaBlock}>
          <label className={styles.textareaLabel}>Kit de equipamentos a ser instalado</label>
          <textarea
            className={styles.textarea}
            placeholder="Descreva os equipamentos..."
            value={data.kit}
            onChange={(e) => onChange('kit', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default Passo1Informacoes;
