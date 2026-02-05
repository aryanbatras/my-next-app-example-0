import { useState, useEffect } from 'react'
import styles from "../../styles/Rendering.module.css"

export default function Home() {
  const [message, setMessage] = useState<string>('')
  const [timestamp, setTimestamp] = useState<string>('')

  useEffect(() => {
    const message = 'This content is rendered on the client side!';
    const timestamp = new Date().toDateString();
    
    setMessage(message);
    setTimestamp(timestamp);
    
    console.log('Client-side render at:', timestamp);
  }, [])
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Client-Side Rendering Example</h1>
      <p className={styles.message}>{message}</p>
      <p className={styles.timestamp}>Rendered at: <br /> {timestamp}</p>
    </div>
  )
}
