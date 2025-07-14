import PageLayout from "./PageLayout";
import styles from "./About.module.css";

const Faq = ({ handleClose }) => {
  return (
    <div className="pages">
      <div className={styles.outerContainer}>
        <PageLayout
          markerText="faq"
          closeOption={true}
          handleClose={handleClose}
        >
          <div className="content-container">
            <h2>Faq</h2>
          </div>
        </PageLayout>
      </div>
    </div>
  );
};
export default Faq;
