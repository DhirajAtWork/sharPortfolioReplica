import PageLayout from "./PageLayout";
import styles from "./About.module.css";

const Contact = ({ handleClose }) => {
  return (
    <div className="pages">
      <div className={styles.outerContainer}>
        <PageLayout
          markerText="contact"
          closeOption={true}
          handleClose={handleClose}
        >
          <div className="content-container">
            <h2>Contact</h2>
          </div>
        </PageLayout>
      </div>
    </div>
  );
};
export default Contact;
