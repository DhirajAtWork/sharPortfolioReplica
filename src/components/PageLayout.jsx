import { useEffect } from "react";
import styles from "./PageLayout.module.css";

const PageLayout = ({ markerText, closeOption, handleClose, children }) => {
  return (
    <>
      <nav className={styles.navbar} id={markerText}>
        <p>{markerText}</p>
        {closeOption && (
          <div onClick={() => handleClose()} className={styles.closeBtn}>
            [X]
          </div>
        )}
      </nav>
      <div className="content">{children}</div>
    </>
  );
};
export default PageLayout;
