import Image from "next/image";
import styles from "./Card.module.css";
import LikeButton from "./LikeButton";

export default function Card({ name, blurb, rating, emoji, genre, image }) {
  return (
    <article className={styles.card}>
      {image ? (
        <Image src={image} alt={name} width={240} height={240} />
      ) : (
        <div className={styles.emoji}>{emoji}</div>
      )}
      <div className="emoji">{emoji}</div>
      <h2>{name}</h2>
      <h3>{genre}</h3>
      <p>{blurb}</p>
      <p className={styles.stars}>{"⭐".repeat(rating)}</p>
      <LikeButton />
    </article>
  );
}
