import { GetServerSideProps } from 'next'
import styles from "../../styles/Rendering.module.css"

interface HomeProps {
  message: string
  timestamp: string
}

export default function Home({ message, timestamp }: HomeProps) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Server-Side Rendering Example</h1>
      <p className={styles.message}>{message}</p>
      <p className={styles.timestamp}>Rendered at: <br /> {timestamp}</p>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  const message = 'This content is rendered on the server!';
  const timestamp = new Date().toDateString();
  
  console.log('Server-side render at:', timestamp);
  
  return {
    props: {
      message,
      timestamp
    }
  }
}