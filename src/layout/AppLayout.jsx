import styles from './appLayout.module.css';
import Content from '@/components/content/Content';

const AppLayout = () => (
  <div className={styles.layout}>
    <Content />
  </div>
);

export default AppLayout;
