import styles from "./card.module.css"

export default function Card(props) {
  return (
    <a href={props.link} target="_blank" className={styles["card"]}>
      {props.name}
    </a>
  );
}