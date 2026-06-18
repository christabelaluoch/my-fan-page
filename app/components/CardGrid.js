import styles from "./CardGrid.module.css";
import Card from "./Card";
import Link from "next/link";

export default function CardGrid({ items }) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
         <Link 
          href={`/faves/${item.id}`} 
          key={item.id} 
          className={styles.cardLink}
          style={{ "--hover-glow": item.glowColor || "rgba(0, 210, 255, 0.6)" }}
        >
        <Card
          key={item.id}
          name={item.name}
          blurb={item.blurb}
          rating={item.rating}
          emoji={item.emoji}
          genre={item.genre}
          image={item.image}
        />
         </Link>
      ))}
    </div>
  );
}
