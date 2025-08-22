import AppNav from "./AppNav";
import Logo from "./Logo";
import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />
      <p>List of cities</p>
      <footer className={styles.copyright}>
        <p className={styles.copyright}>
          Copyright &copy; WiseApp Inc {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default Sidebar;
