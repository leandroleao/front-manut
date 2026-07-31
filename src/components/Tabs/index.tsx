import styles from './Tabs.module.css';

export type TabItem = {
  label: string;
  value: string;
};

type TabsProps = {
  tabs: TabItem[];
  activeTab: string;
  onChange: (value: string) => void;
  variant?: 'default' | 'sub';
};

function Tabs({ tabs, activeTab, onChange, variant = 'default' }: TabsProps) {
  return (
    <div className={`${styles.tabsGroup} ${variant === 'sub' ? styles.sub : ''}`}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={`${styles.tab} ${activeTab === tab.value ? styles.active : ''}`}
          onClick={() => onChange(tab.value)}
          type="button"
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
