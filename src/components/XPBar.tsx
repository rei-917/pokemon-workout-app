//経験値バー

import styles from "./XPBar.module.css";

export default function XPBar() {
  const currentXP = 750;
  const maxXP = 1000;
  const percentage = (currentXP / maxXP) * 100;

  return (
    <div className={styles.barContainer}>
      <div className={styles.barWrapper}>
        <div className={styles.barFill} style={{ width: `${percentage}%` }} />
      </div>
      <p className={styles.xpText}>
        {currentXP} / {maxXP} XP
      </p>
    </div>
  );
}
