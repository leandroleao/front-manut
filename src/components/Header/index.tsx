import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import Sidebar from '../Sidebar';
import styles from './Header.module.css';

type HeaderProps = {
  title?: string;
};

function Header({ title = 'Manutenção Offshore' }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        {/* Hamburguer */}
        <button
          className={styles.headerHamburger}
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Abrir menu de navegação"
          title="Menu"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <line x1="3" y1="6"  x2="21" y2="6"  strokeLinecap="round" />
            <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" />
            <line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" />
          </svg>
        </button>

        <div className={styles.headerBrand}>
          <div className={styles.headerBrandMark}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5FA8C9" strokeWidth="1.4">
              <path d="M3 17 L9 11 L13 15 L21 6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15 6 H21 V12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Manutenção</strong>&nbsp;Offshore
        </div>

        <div className={styles.headerActions}>
          <button
            className={styles.headerThemeBtn}
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}

export default Header;

