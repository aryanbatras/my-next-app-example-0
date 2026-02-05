import styles from "../styles/Home.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Next.js Rendering Methods</h1>
      <div className={styles.buttonContainer}>
        <Link href="/csr">
          <button className={styles.button}>Client Side Rendering</button>
        </Link>
        <Link href="/ssr">
          <button className={styles.button}>Server Side Rendering</button>
        </Link>
        <Link href="/ssg">
          <button className={styles.button}>Static Site Generation</button>
        </Link>
        <Link href="/isr">
          <button className={styles.button}>Incremental Static Regeneration</button>
        </Link>
      </div>
    </div>
  );
}
