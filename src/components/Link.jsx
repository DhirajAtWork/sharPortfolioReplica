import PageLayout from "./PageLayout";
import styles from "./About.module.css";

const Link = ({ handleClose }) => {
  return (
    <div className="pages">
      <div className={styles.outerContainer}>
        <PageLayout
          markerText="link"
          closeOption={true}
          handleClose={handleClose}
        >
          <div className="content-container">
            <h2>Link</h2>
          </div>
        </PageLayout>
      </div>
    </div>
  );
};
export default Link;
