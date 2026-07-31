import { useRef, useState } from 'react';
import styles from '../VisitaTecnica.module.css';

type Foto = {
  id: string;
  dataUrl: string;
  legenda: string;
};

type EquipBlock = {
  id: string;
  idEquipamento: string;
  estadoEquipamento: string;
  fotos: Foto[];
};

export type Passo4Data = {
  blocos: EquipBlock[];
};

type Props = {
  data: Passo4Data;
  onChange: (data: Passo4Data) => void;
};

let _uid = 0;
const uid = () => String(++_uid);

function Passo4RegistroFotografico({ data, onChange }: Props) {
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const updateBloco = (id: string, patch: Partial<EquipBlock>) => {
    onChange({
      blocos: data.blocos.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    });
  };

  const addBloco = () => {
    onChange({
      blocos: [
        ...data.blocos,
        { id: uid(), idEquipamento: '', estadoEquipamento: '', fotos: [] },
      ],
    });
  };

  const handleFileChange = (blocoId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    Promise.all(
      files.map(
        (file) =>
          new Promise<Foto>((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({ id: uid(), dataUrl: reader.result as string, legenda: '' });
            reader.readAsDataURL(file);
          })
      )
    ).then((novas) => {
      const bloco = data.blocos.find((b) => b.id === blocoId);
      if (!bloco) return;
      updateBloco(blocoId, { fotos: [...bloco.fotos, ...novas] });
    });

    // limpa o input para permitir re-seleção do mesmo arquivo
    e.target.value = '';
  };

  const removePhoto = (blocoId: string, fotoId: string) => {
    const bloco = data.blocos.find((b) => b.id === blocoId);
    if (!bloco) return;
    updateBloco(blocoId, { fotos: bloco.fotos.filter((f) => f.id !== fotoId) });
  };

  const updateLegenda = (blocoId: string, fotoId: string, legenda: string) => {
    const bloco = data.blocos.find((b) => b.id === blocoId);
    if (!bloco) return;
    updateBloco(blocoId, {
      fotos: bloco.fotos.map((f) => (f.id === fotoId ? { ...f, legenda } : f)),
    });
  };

  return (
    <div className={styles.card}>
      {data.blocos.map((bloco) => (
        <div key={bloco.id} className={styles.equipBlock}>
          {/* Cabeçalho do equipamento */}
          <div className={styles.equipHead}>
            <div className={styles.equipField}>
              <label>ID / Equipamento</label>
              <input
                placeholder="Ex: 123 - equipamento 1"
                value={bloco.idEquipamento}
                onChange={(e) => updateBloco(bloco.id, { idEquipamento: e.target.value })}
              />
            </div>
            <div className={styles.equipField}>
              <label>Estado dos equipamentos</label>
              <input
                placeholder="Ex: Operacional"
                value={bloco.estadoEquipamento}
                onChange={(e) => updateBloco(bloco.id, { estadoEquipamento: e.target.value })}
              />
            </div>
          </div>

          {/* Linha de upload */}
          <div className={styles.uploadRow}>
            {bloco.fotos.map((foto) => (
              <div key={foto.id} className={styles.uploadItem}>
                <div className={styles.uploadTile}>
                  <img src={foto.dataUrl} alt={foto.legenda} className={styles.uploadTilePreview} />
                  <button
                    type="button"
                    className={styles.uploadTileRemove}
                    onClick={() => removePhoto(bloco.id, foto.id)}
                    title="Remover foto"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <input
                  className={styles.captionInput}
                  placeholder="Legenda..."
                  value={foto.legenda}
                  onChange={(e) => updateLegenda(bloco.id, foto.id, e.target.value)}
                />
              </div>
            ))}

            {/* Tile de adicionar fotos */}
            <div className={styles.uploadItem}>
              <div
                className={`${styles.uploadTile} ${styles.uploadTileAdd}`}
                onClick={() => fileInputRefs.current[bloco.id]?.click()}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
                <span>Adicionar fotos</span>
              </div>
              <input
                ref={(el) => { fileInputRefs.current[bloco.id] = el; }}
                type="file"
                accept="image/*"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => handleFileChange(bloco.id, e)}
              />
            </div>
          </div>
        </div>
      ))}

      {/* Botão adicionar equipamento */}
      <div style={{ padding: '8px 32px 24px' }}>
        <button type="button" className={styles.equipAddBtn} onClick={addBloco}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
          Adicionar equipamento
        </button>
      </div>
    </div>
  );
}

export default Passo4RegistroFotografico;
