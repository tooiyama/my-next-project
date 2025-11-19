import styles from "./not-found.module.css";
import Hero from "@/app/_components/Hero";
import Sheet from "@/app/_components/Sheet";

export default function NotFound() {
  return(
    <>
        <Hero title="404" sub="ページが見つかりません" />
    <div className={styles.container}>
      <dl>
        <dt className={styles.title}>ページが見つかりません</dt>
        <dd className={styles.text}>
          あたながアクセスしようとしたページは存在しません<br />URLをご確認ください
        </dd>
      </dl>
    </div>
    </>

  );
}