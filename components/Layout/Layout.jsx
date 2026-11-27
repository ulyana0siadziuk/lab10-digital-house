import PropTypes from "prop-types";
import { Container } from "react-bootstrap";
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";
import styles from "./Layout.module.css";

function Layout({ children }) {
  return (
    <div className="pb-5">
      <a href="#main-content" className={styles.skipLink}>
        Перейти к основному содержимому
      </a>
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Container className="pt-4">{children}</Container>
      </main>
      <Container>
        <Footer />
      </Container>
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
