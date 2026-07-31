import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/AuthContext';
import { useTheme } from '../../../contexts/ThemeContext';
import styles from './Login.module.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    const success = await login(email, password);

    if (success) {
      navigate('/dashboard');
      return;
    }

    setError('Credenciais inválidas. Verifique e-mail e senha.');
    setIsSubmitting(false);
  };

  return (
    <div className={styles.loginPage}>

      {/* ---- Painel esquerdo: brand ---- */}
      <div className={styles.brandPanel}>
        <div className={styles.gridOverlay} />

        <svg className={styles.contourSvg} viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="#5FA8C9" strokeWidth="1">
            <path d="M -50 150 Q 200 100 400 160 T 850 140" opacity="0.25" />
            <path d="M -50 230 Q 220 190 420 240 T 850 220" opacity="0.2" />
            <path d="M -50 310 Q 240 280 440 320 T 850 300" opacity="0.16" />
            <path d="M -50 700 Q 200 650 420 710 T 850 690" opacity="0.22" />
            <path d="M -50 770 Q 220 730 440 780 T 850 760" opacity="0.17" />
            <path d="M -50 840 Q 240 810 460 850 T 850 830" opacity="0.12" />
          </g>
        </svg>

        <div className={styles.brandTop}>
          <div className={styles.brandMark}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5FA8C9" strokeWidth="1.4">
              <path d="M3 17 L9 11 L13 15 L21 6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15 6 H21 V12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className={styles.brandName}>
            <strong>Manutenção</strong> Offshore
          </div>
        </div>

        <div className={styles.brandMid}>
          <div className={styles.eyebrow}>Plataforma de gestão de manutenção</div>
          <div className={styles.brandTitle}>Controle operacional</div>
          <div className={styles.brandDesc}>
            Visita técnica, manutenções preventivas e corretivas, mobilização e desmobilização.
          </div>
        </div>

        <div className={styles.brandBottom}>
          <div className={styles.statusLine}>
            <span className={styles.statusItem}>
              <span className={`${styles.dot} ${styles.dotOnline}`} />
              SISTEMA ONLINE
            </span>
            <span className={styles.statusItem}>14 EMBARCAÇÕES MONITORADAS</span>
            <span className={styles.statusItem}>99.97% EVENTOS REGISTRADOS</span>
          </div>
        </div>
      </div>

      {/* ---- Painel direito: form ---- */}
      <div className={styles.formPanel}>
        <button
          className={styles.themeToggle}
          onClick={toggleTheme}
          title={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
        >
          {theme === 'light' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
        </button>

        <div className={styles.formCard}>
          <div className={styles.formEyebrow}>Acesso ao sistema</div>
          <div className={styles.formTitle}>Bem-vindo de volta</div>
          <div className={styles.formSubtitle}>Entre com suas credenciais para continuar.</div>

          <form onSubmit={handleSubmit} noValidate>
            {error && (
              <div className={styles.errorMsg} role="alert">
                {error}
              </div>
            )}

            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="email">
                E-mail <span className={styles.req}>*</span>
              </label>
              <input
                id="email"
                className={styles.fieldInput}
                type="email"
                placeholder="seu.nome@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="password">
                Senha <span className={styles.req}>*</span>
              </label>
              <input
                id="password"
                className={styles.fieldInput}
                type="password"
                placeholder="••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <div className={styles.rowBetween}>
              <label className={styles.remember}>
                <input type="checkbox" /> Manter conectado
              </label>
              <a href="#" className={styles.forgot}>Esqueceu a senha?</a>
            </div>

            <button className={styles.btnEnter} type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Autenticando...' : 'Entrar'}
              {!isSubmitting && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </form>

          <div className={styles.formFooter}>SISTEMA RESTRITO · ACESSO MONITORADO</div>
        </div>
      </div>

    </div>
  );
}

export default LoginPage;
