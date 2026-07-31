import styles from '../VisitaTecnica.module.css';

export type Passo3Data = {
  observacoes: string;
};

type Props = {
  data: Passo3Data;
  onChange: (field: keyof Passo3Data, value: string) => void;
};

function Passo3Observacoes({ data, onChange }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.formInner}>
        <div className={styles.textareaBlock}>
          <label className={styles.textareaLabel}>Observações e Considerações Finais</label>
          <textarea
            className={styles.textarea}
            style={{ minHeight: 280 }}
            placeholder="Descreva as observações e considerações finais da visita técnica..."
            value={data.observacoes}
            onChange={(e) => onChange('observacoes', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default Passo3Observacoes;
