import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import Sidebar from "../SideBar/SideBar";
import styles from "./MainLayout.module.css";

export default function MainLayout({ children, showSidebar = true }) {
  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        {showSidebar && (
          <aside className={styles.sidebar}>
            <Sidebar />
          </aside>
        )}

        <div className={styles.pageArea}>
          <Navbar />
          <main className={styles.main}>{children}</main>
          {/* <Footer /> */}
        </div>
      </div>
    </div>
  );
}
