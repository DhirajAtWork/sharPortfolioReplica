import PageLayout from "./PageLayout";
import styles from "./About.module.css";

const Work = ({ handleClose }) => {
  return (
    <div className="pages">
      <div className={styles.outerContainer}>
        <PageLayout
          markerText="work"
          closeOption={true}
          handleClose={handleClose}
        >
          <div className="content-container">
            <h2>Work</h2>
          </div>
        </PageLayout>
      </div>
    </div>
  );
};
export default Work;
