import { useState } from 'react';
import styles from '../VisitaTecnica.module.css';

type PillGroupProps = {
  options: string[];
  value: string;
  onChange: (v: string) => void;
};

function PillGroup({ options, value, onChange }: PillGroupProps) {
  return (
    <div className={styles.pillGroup}>
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={`${styles.pill} ${value === opt ? styles.selected : ''}`}
          onClick={() => onChange(value === opt ? '' : opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export type Passo2Data = {
  possuiGuindaste: string;
  bordoGuindaste: string;
  guindasteAlcance: string;
  possuiMolinete: string;
  molineteOperacional: string;
  tipoConves: string;
  estadoConves: string;
  distanciaCarretel: string;
};

type Props = {
  data: Passo2Data;
  onChange: (field: keyof Passo2Data, value: string) => void;
};

function Passo2Checklist({ data, onChange }: Props) {
  return (
    <div className={styles.card}>
      {/* Seção 1 */}
      <div className={styles.sectionBar}>Verificação do guindaste e molinete</div>
      <div className={styles.sectionBody}>
        <div className={styles.qRow}>
          <span className={styles.qText}>A embarcação possui guindaste?</span>
          <PillGroup options={['Sim', 'Não']} value={data.possuiGuindaste} onChange={(v) => onChange('possuiGuindaste', v)} />
        </div>
        <div className={`${styles.qRow} ${styles.sub}`}>
          <span className={styles.qText}>Sim, qual o bordo do guindaste?</span>
          <PillGroup options={['BB', 'BE']} value={data.bordoGuindaste} onChange={(v) => onChange('bordoGuindaste', v)} />
        </div>
        <div className={styles.qRow}>
          <span className={styles.qText}>O guindaste possui alcance para realizar o lançamento e recolhimento do Boom Vane?</span>
          <PillGroup options={['Sim', 'Não']} value={data.guindasteAlcance} onChange={(v) => onChange('guindasteAlcance', v)} />
        </div>
        <div className={styles.qRow}>
          <span className={styles.qText}>A embarcação possui molinete?</span>
          <PillGroup options={['Sim', 'Não', 'BB', 'BE']} value={data.possuiMolinete} onChange={(v) => onChange('possuiMolinete', v)} />
        </div>
        <div className={`${styles.qRow} ${styles.sub}`}>
          <span className={styles.qText}>Sim, o molinete está operacional?</span>
          <PillGroup options={['Sim', 'Não']} value={data.molineteOperacional} onChange={(v) => onChange('molineteOperacional', v)} />
        </div>
      </div>

      {/* Seção 2 */}
      <div className={styles.sectionBar}>Verificação de itens no convés</div>
      <div className={styles.sectionBody}>
        <div className={styles.qRow}>
          <span className={styles.qText}>Informar qual o tipo de convés.</span>
          <PillGroup options={['Madeirame', 'Chapa']} value={data.tipoConves} onChange={(v) => onChange('tipoConves', v)} />
        </div>
        <div className={styles.qRow}>
          <span className={styles.qText}>Qual o estado de conservação do convés?</span>
          <PillGroup options={['Apto', 'Não apto']} value={data.estadoConves} onChange={(v) => onChange('estadoConves', v)} />
        </div>
        <div className={styles.qRow}>
          <span className={styles.qText}>Qual a distância do carretel principal para a popa?</span>
          <input
            className={styles.textInline}
            placeholder="Ex: 09 metros"
            value={data.distanciaCarretel}
            onChange={(e) => onChange('distanciaCarretel', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default Passo2Checklist;
