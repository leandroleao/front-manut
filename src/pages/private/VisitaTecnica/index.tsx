import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Breadcrumb, { type BreadcrumbStep } from '../../../components/Breadcrumb';
import Passo1Informacoes, { type Passo1Data } from './steps/Passo1Informacoes';
import Passo2Checklist, { type Passo2Data } from './steps/Passo2Checklist';
import Passo3Observacoes, { type Passo3Data } from './steps/Passo3Observacoes';
import Passo4RegistroFotografico, { type Passo4Data } from './steps/Passo4RegistroFotografico';
import styles from './VisitaTecnica.module.css';

const STEPS: BreadcrumbStep[] = [
  { label: 'Informações Gerais',                value: 'passo1' },
  { label: 'Checklist',                         value: 'passo2' },
  { label: 'Observações e Considerações Finais', value: 'passo3' },
  { label: 'Registros Fotográficos',            value: 'passo4' },
];

const STEP_ORDER = STEPS.map((s) => s.value);

function VisitaTecnicaPage() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState('passo1');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const [passo1, setPasso1] = useState<Passo1Data>({
    cliente: '', armador: '', embarcacao: '', localVisita: '',
    contatoAbordo: '', equipeOceanPact: '', data: '', kit: '',
  });

  const [passo2, setPasso2] = useState<Passo2Data>({
    possuiGuindaste: '', bordoGuindaste: '', guindasteAlcance: '',
    possuiMolinete: '', molineteOperacional: '',
    tipoConves: '', estadoConves: '', distanciaCarretel: '',
  });

  const [passo3, setPasso3] = useState<Passo3Data>({ observacoes: '' });

  const [passo4, setPasso4] = useState<Passo4Data>({
    blocos: [{ id: '1', idEquipamento: '', estadoEquipamento: '', fotos: [] }],
  });

  /* fecha menu ao clicar fora */
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleStepChange = (step: string) => setActiveStep(step);

  const handleAvancar = () => {
    const idx = STEP_ORDER.indexOf(activeStep);
    if (idx < STEP_ORDER.length - 1) setActiveStep(STEP_ORDER[idx + 1]);
  };

  const handleVoltar = () => {
    const idx = STEP_ORDER.indexOf(activeStep);
    if (idx > 0) setActiveStep(STEP_ORDER[idx - 1]);
    else navigate(-1);
  };

  return (
    <div className={styles.page}>
      {/* Topbar */}
      <div className={styles.topbar}>
        <span className={styles.tagPill}>
          <span className={styles.tagDot} />
          Visita Técnica
        </span>
      </div>

      {/* Page header */}
      <div className={styles.pageHeader}>
        <button className={`${styles.iconBtn} ${styles.backBtn}`} onClick={handleVoltar} type="button" title="Voltar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Kebab menu */}
        <div ref={menuRef} style={{ position: 'absolute', top: 0, right: 24 }}>
          <button
            className={`${styles.iconBtn} ${styles.kebabBtn}`}
            style={{ position: 'static' }}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            title="Mais opções"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="5" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="12" cy="19" r="1.6" />
            </svg>
          </button>

          {menuOpen && (
            <div className={styles.dropdownWrapper}>
              {[
                { label: 'Editar', icon: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z' },
                { label: 'Enviar para revisão', icon: 'M12 5v14M5 12h14' },
                { label: 'Aprovar', icon: 'M9 12l2 2 4-4' },
                { label: 'Reabrir', icon: 'M4 4v6h6M20 20v-6h-6' },
                { label: 'Gerar relatório', icon: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6' },
              ].map((item) => (
                <button key={item.label} type="button" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item.label}
                </button>
              ))}
              <button type="button" className={`${styles.dropdownItem} ${styles.danger}`} onClick={() => setMenuOpen(false)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Excluir
              </button>
            </div>
          )}
        </div>

        <div className={styles.pageTitle}>Relatório de Visita Técnica</div>
        <Breadcrumb steps={STEPS} activeStep={activeStep} onStepClick={handleStepChange} />
      </div>

      {/* Conteúdo do passo ativo */}
      <div className={styles.content}>
        {activeStep === 'passo1' && (
          <Passo1Informacoes
            data={passo1}
            onChange={(field, value) => setPasso1((prev) => ({ ...prev, [field]: value }))}
          />
        )}

        {activeStep === 'passo2' && (
          <Passo2Checklist
            data={passo2}
            onChange={(field, value) => setPasso2((prev) => ({ ...prev, [field]: value }))}
          />
        )}

        {activeStep === 'passo3' && (
          <Passo3Observacoes
            data={passo3}
            onChange={(field, value) => setPasso3((prev) => ({ ...prev, [field]: value }))}
          />
        )}

        {activeStep === 'passo4' && (
          <Passo4RegistroFotografico
            data={passo4}
            onChange={setPasso4}
          />
        )}

        {/* Ações */}
        <div className={styles.actions}>
          <button type="button" className={`${styles.btn} ${styles.btnDangerOutline}`} onClick={() => navigate('/relatorios')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
            Cancelar
          </button>
          <button type="button" className={`${styles.btn} ${styles.btnDark}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
              <path d="M17 21v-8H7v8M7 3v5h8" />
            </svg>
            Salvar
          </button>
          <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleAvancar} disabled={activeStep === STEP_ORDER[STEP_ORDER.length - 1]}>
            Avançar
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default VisitaTecnicaPage;
