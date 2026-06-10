import styles from './page.module.css';
import Image from 'next/image';
import LiteboxLogo from '@/public/litebox.svg';

const SLIDES = Array.from({ length: 5 }).map((_, i) => i);

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.scroll}>
        <div className={styles.scrollContent}>
          {SLIDES.map(index => (
            <h1 key={index.toString()}>
              Litebox <Image src={LiteboxLogo} alt='litebox-logo' /> team
            </h1>
          ))}
        </div>
      </div>
    </main>
  );
}
