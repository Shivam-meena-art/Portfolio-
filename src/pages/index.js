// pages/index.js
import Navbar from '../components/Navbar';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div>
      <Navbar />
      <main className={styles.main}>
        <h3 style={{textAlign: 'center', marginTop: '1rem'}}>Welcome!</h3>
        <div className={styles.heroText}>
          <h1>Hello<br />I am <span className={styles.highlight}>Shivam</span></h1>
          <p style={{marginLeft: '2rem'}}>Shivam Meena<br />Engineering Student & Aspiring Developer</p>
        </div>
      </main>
    </div>
  );
}
