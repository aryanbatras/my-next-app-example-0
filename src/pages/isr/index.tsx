import { GetStaticProps } from 'next'
import styles from "../../styles/Rendering.module.css"

interface HomeProps {
  message: string
  timestamp: string
}

export default function Home({ message, timestamp }: HomeProps) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Incremental Static Regeneration Example</h1>
      <p className={styles.message}>{message}</p>
      <p className={styles.timestamp}>Generated at: <br /> {timestamp}</p>
    </div>
  )
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const message = 'This content is regenerated every 10 seconds!';
  const timestamp = new Date().toDateString();
  
  console.log('ISR generation at:', timestamp);
  
  return {
    props: {
      message,
      timestamp
    },
    revalidate: 10
  }
}
