import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Tabs, { type TabItem } from '../../../components/Tabs';
import TableGrid, { type Column, type RowAction } from '../../../components/TableGrid';
import Pagination from '../../../components/Pagination';
import styles from './Relatorios.module.css';

type Relatorio = {
  id: string;
  local: string;
  cliente: string;
  atividade: string;
  embarcacao: string;
  dataInicio: string;
  dataTermino: string;
};

const MOCK_DATA: Relatorio[] = [
  { id: '4346', local: 'Base EFEN',   cliente: 'Efen',      atividade: 'Cerco Preventivo', embarcacao: 'FIRE SERPENT',       dataInicio: '19/04/2026 15:55', dataTermino: '21/04/2026 15:55' },
  { id: '4343', local: 'Base BPAE',   cliente: 'Intermoor', atividade: 'Cerco Preventivo', embarcacao: 'Oceanica sub VII',   dataInicio: '18/04/2026 07:30', dataTermino: '19/04/2026 07:30' },
  { id: '4338', local: 'Base Alumar', cliente: 'Alumar',    atividade: 'Cerco Programado', embarcacao: 'VALE BRASIL',        dataInicio: '17/04/2026 08:45', dataTermino: '17/04/2026 13:20' },
  { id: '4335', local: 'Base EFEN',   cliente: 'Efen',      atividade: 'Cerco Preventivo', embarcacao: 'PIAGET 17',          dataInicio: '16/04/2026 16:10', dataTermino: '16/04/2026 20:30' },
  { id: '4330', local: 'Base BPAE',   cliente: 'Intermoor', atividade: 'Cerco Preventivo', embarcacao: 'OCEANICA SUB VI',    dataInicio: '15/04/2026 09:20', dataTermino: '15/04/2026 16:10' },
  { id: '4326', local: 'Base Alumar', cliente: 'Alumar',    atividade: 'Cerco Programado', embarcacao: 'NSU CHALLENGER',     dataInicio: '14/04/2026 07:40', dataTermino: '14/04/2026 12:15' },
  { id: '4321', local: 'Base EFEN',   cliente: 'Efen',      atividade: 'Cerco Preventivo', embarcacao: 'GLOBAL LEADER',      dataInicio: '13/04/2026 16:00', dataTermino: '13/04/2026 20:00' },
  { id: '4318', local: 'Base BPAE',   cliente: 'Intermoor', atividade: 'Cerco Programado', embarcacao: 'CLIPPER OCEAN',      dataInicio: '12/04/2026 10:05', dataTermino: '12/04/2026 15:15' },
  { id: '4314', local: 'Base Alumar', cliente: 'Alumar',    atividade: 'Cerco Preventivo', embarcacao: 'STI CRESCENT',       dataInicio: '11/04/2026 09:15', dataTermino: '11/04/2026 13:45' },
  { id: '4310', local: 'Base EFEN',   cliente: 'Efen',      atividade: 'Cerco Programado', embarcacao: 'FIRE SERPENT',       dataInicio: '10/04/2026 15:50', dataTermino: '10/04/2026 19:40' },
];

const STATUS_TABS: TabItem[] = [
  { label: 'Todos',         value: 'todos' },
  { label: 'Em Aberto',     value: 'em-aberto' },
  { label: 'Em Revisão',    value: 'em-revisao' },
  { label: 'Aprovado',      value: 'aprovado' },
  { label: 'Finalizados',   value: 'finalizados' },
];

const ATIVIDADE_TABS: TabItem[] = [
  { label: 'Todos',                    value: 'todos' },
  { label: 'Visita Técnica',           value: 'visita-tecnica' },
  { label: 'Manutenção Preventiva',    value: 'manutencao-preventiva' },
  { label: 'Manutenção Corretiva',     value: 'manutencao-corretiva' },
  { label: 'Mobilização',              value: 'mobilizacao' },
  { label: 'Desmobilização',           value: 'desmobilizacao' },
];

const COLUMNS: Column[] = [
  { key: 'id',          label: 'Id Relatório',         mono: true },
  { key: 'local',       label: 'Local' },
  { key: 'cliente',     label: 'Cliente' },
  { key: 'atividade',   label: 'Atividade realizada' },
  { key: 'embarcacao',  label: 'Embarcação' },
  { key: 'dataInicio',  label: 'Data início',           mono: true },
  { key: 'dataTermino', label: 'Data término',          mono: true },
];

const PAGE_SIZE = 10;
const TOTAL = 87;

function RelatoriosPage() {
  const navigate = useNavigate();
  const [statusTab, setStatusTab]     = useState('todos');
  const [atividadeTab, setAtividadeTab] = useState('todos');
  const [page, setPage]               = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [filterCliente,   setFilterCliente]   = useState('');
  const [filterAtividade, setFilterAtividade] = useState('');
  const [filterEmbarcacao, setFilterEmbarcacao] = useState('');
  const [filterDataInicio,  setFilterDataInicio]  = useState('');
  const [filterDataFim,     setFilterDataFim]     = useState('');

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? MOCK_DATA.map((r) => r.id) : []);
  };

  const handleLimpar = () => {
    setFilterCliente('');
    setFilterAtividade('');
    setFilterEmbarcacao('');
    setFilterDataInicio('');
    setFilterDataFim('');
    setPage(1);
  };

  const ACTIONS: RowAction[] = [
    {
      label: 'Abrir',
      variant: 'primary',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      onClick: (row) => navigate(`/relatorios/${row.id}`),
    },
    {
      label: 'Editar',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
        </svg>
      ),
      onClick: (row) => navigate(`/relatorios/${row.id}/editar`),
    },
  ];

  return (
    <div className={styles.page}>
      {/* Topbar */}
      <div className={styles.topbar}>
        <button className={styles.backBtn} onClick={() => navigate(-1)} type="button" title="Voltar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className={styles.topbarTitle}>Relatórios de Manutenção Offshore</div>
      </div>

      <div className={styles.content}>
        {/* Filtros */}
        <div className={styles.filterCard}>
          <div className={styles.filterFields}>
            <div className={styles.filterField}>
              <label className={styles.filterLabel}>Cliente</label>
              <select className={styles.filterSelect} value={filterCliente} onChange={(e) => setFilterCliente(e.target.value)}>
                <option value="">Escolha o valor</option>
                <option value="efen">Efen</option>
                <option value="intermoor">Intermoor</option>
                <option value="alumar">Alumar</option>
              </select>
            </div>
            <div className={styles.filterField}>
              <label className={styles.filterLabel}>Atividade realizada</label>
              <select className={styles.filterSelect} value={filterAtividade} onChange={(e) => setFilterAtividade(e.target.value)}>
                <option value="">Escolha o valor</option>
                <option value="preventivo">Cerco Preventivo</option>
                <option value="programado">Cerco Programado</option>
              </select>
            </div>
            <div className={styles.filterField}>
              <label className={styles.filterLabel}>Embarcação</label>
              <select className={styles.filterSelect} value={filterEmbarcacao} onChange={(e) => setFilterEmbarcacao(e.target.value)}>
                <option value="">Escolha o valor</option>
              </select>
            </div>
            <div className={styles.filterField}>
              <label className={styles.filterLabel}>Data início</label>
              <input className={styles.filterInput} type="date" value={filterDataInicio} onChange={(e) => setFilterDataInicio(e.target.value)} />
            </div>
            <div className={styles.filterField}>
              <label className={styles.filterLabel}>Data fim</label>
              <input className={styles.filterInput} type="date" value={filterDataFim} onChange={(e) => setFilterDataFim(e.target.value)} />
            </div>
          </div>
          <div className={styles.filterActions}>
            <button type="button" className={`${styles.btn} ${styles.btnOutline}`} onClick={handleLimpar}>Limpar</button>
            <button type="button" className={`${styles.btn} ${styles.btnPrimary}`}>Filtrar</button>
          </div>
        </div>

        {/* Ação superior */}
        <div className={styles.topActions}>
          <button type="button" className={`${styles.btn} ${styles.btnDark}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <path d="M14 2v6h6" />
            </svg>
            Gerar relatórios
          </button>
        </div>

        {/* Tabela */}
        <div className={styles.tableCard}>
          <Tabs tabs={STATUS_TABS}    activeTab={statusTab}    onChange={setStatusTab} />
          <Tabs tabs={ATIVIDADE_TABS} activeTab={atividadeTab} onChange={setAtividadeTab} variant="sub" />

          <TableGrid
            columns={COLUMNS}
            data={MOCK_DATA as unknown as Record<string, unknown>[]}
            actions={ACTIONS}
            selectable
            selectedIds={selectedIds}
            idKey="id"
            onToggleSelect={handleToggleSelect}
            onToggleSelectAll={handleToggleSelectAll}
          />

          <Pagination total={TOTAL} page={page} pageSize={PAGE_SIZE} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}

export default RelatoriosPage;
