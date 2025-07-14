import PageLayout from "./PageLayout";
import styles from "./About.module.css";

const About = ({ handleClose }) => {
  return (
    <div className="pages">
      <div className={styles.outerContainer}>
        <PageLayout
          markerText="about"
          closeOption={true}
          handleClose={handleClose}
        >
          <div className="content-container">
            <h2>About</h2>
          </div>
        </PageLayout>
      </div>
    </div>
  );
};
export default About;
