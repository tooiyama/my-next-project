import Image from "next/image";
import styles from "./page.module.css";


const data ={
  contents: [
    {
      id: "1",
      image:{
        url:"/img-member1.webp",
        width:240,
        height:240,
      },
      name: "デイビット",
      position: "CEO",
      profile: "デイビットの情報が入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。"
    },
    {
      id: "1",
      image:{
        url:"/img-member2.webp",
        width:240,
        height:240,
      },
      name: "エミリー",
      position: "COO",
      profile: "デイビットの情報が入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。"
    },
    {
      id: "3",
      image:{
        url:"/img-member3.webp",
        width:240,
        height:240,
      },
      name: "クロワッサン",
      position: "CTO",
      profile: "デイビットの情報が入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。"
    },
  ],
};

export default function Page(){
  return(
    <div className={styles.container}>
      {data.contents.length === 0 ? (
        <p className={styles.empty}>メンバーがいません</p>
  ) : (
    <ul>
     {data.contents.map((member) => (
      <li key={member.id} className={styles.list}>
        <Image
        src={member.image.url}
        alt=""
        width={member.image.width}
        height={member.image.height}
        className={styles.image}
        />
        <dl>
          <dt className={styles.name}>{member.name}</dt>
          <dd className={styles.position}>{member.position}</dd>
          <dd className={styles.profile}>{member.profile}</dd>
        </dl>
      </li>
     ))}
    </ul>
  )}
    </div>
  );
}