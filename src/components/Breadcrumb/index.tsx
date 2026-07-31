import styles from './Breadcrumb.module.css';

export type BreadcrumbStep = {
  label: string;
  value: string;
};

type BreadcrumbProps = {
  steps: BreadcrumbStep[];
  activeStep: string;
  onStepClick?: (value: string) => void;
};

function Breadcrumb({ steps, activeStep, onStepClick }: BreadcrumbProps) {
  const activeIndex = steps.findIndex((s) => s.value === activeStep);

  return (
    <div className={styles.stepper}>
      {steps.flatMap((step, idx) => {
        const isActive = step.value === activeStep;
        const isCompleted = idx < activeIndex;

        const items = [];

        if (idx > 0) {
          items.push(
            <span key={`sep-${idx}`} className={styles.sep}>
              &gt;&gt;&gt;
            </span>
          );
        }

        items.push(
          <button
            key={step.value}
            type="button"
            className={`${styles.step} ${isActive ? styles.active : ''} ${isCompleted ? styles.completed : ''}`}
            onClick={() => onStepClick?.(step.value)}
            aria-current={isActive ? 'step' : undefined}
          >
            {step.label}
          </button>
        );

        return items;
      })}
    </div>
  );
}

export default Breadcrumb;
