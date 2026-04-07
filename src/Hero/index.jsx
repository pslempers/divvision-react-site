import { useState } from "react"
import styles from "./hero.module.css"

export default function Hero() {
  const [count, setCount] = useState(0);
  const heroArray = [' div', 'n element', ' button'];

  //With each click, increase the count until 2, then start over.
  function handleClick() {
    if (count > 1) {
      setCount(0);
    }
    else {
      setCount(count + 1);
      console.log('yep');
    }
  }

  return (
    <div className={styles['hero']}>
      <h1 onClick={handleClick}>How to center a{heroArray[count]}.</h1>
    </div>
  );
}