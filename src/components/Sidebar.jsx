import AppNav from "./AppNav";
import Logo from "./Logo";
import styles from "./Sidebar.module.css";
import {  Outlet } from "react-router-dom";

function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />
      <Outlet/>
      <footer className={styles.copyright}>
        <p className={styles.copyright}>
          Copyright &copy; WiseApp Inc {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default Sidebar;
