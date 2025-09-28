import Image from "next/image";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        {/* Logo */}
        <div className={styles.navbarLogo}>
          <Link href="/">
            <Image
              src="/next.svg"
              alt="College Logo"
              width={120}
              height={40}
              priority
            />
          </Link>
        </div>

        {/* Navigation Links */}
        <div className={styles.navbarLinks}>
          <Link href="/" className={styles.navbarLink}>
            Home
          </Link>
          <Link href="/about" className={styles.navbarLink}>
            About
          </Link>
          <Link href="/programs" className={styles.navbarLink}>
            Programs
          </Link>
          <Link href="/admissions" className={styles.navbarLink}>
            Admissions
          </Link>
          <Link href="/contact" className={styles.navbarLink}>
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className={styles.mobileMenuButton}>
          <button className={styles.hamburger}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
