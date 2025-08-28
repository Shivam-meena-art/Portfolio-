"use client";

import Navbar from "../../components/Navbar";
import Image from "next/image";
import styles from "../../styles/ContactPage.module.css";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className={styles.container}>
        <div className={styles.textSection}>
          <h1>Contact me to start a<br />collaboration together</h1>
          <p>Email: <a href="mailto:your.email@example.com">your.email@example.com</a></p>
          <p>Location: Milan - Italy</p>
        </div>
        <div className={styles.imageSection}>
          <Image
            src="/images/profile-photo.jpg"
            alt="Profile Photo"
            width={650}
            height={1000}
            priority
            className={styles.profileImage}
          />
        </div>
      </main>
    </>
  );
}
