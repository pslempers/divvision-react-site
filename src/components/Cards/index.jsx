import styles from "./cards.module.css"
import Card from '../Card'


export default function Cards() {
  // I created individual card objects that can help organize the props I pass to each card.
  const card1 =
  {
    link: "https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Center_an_element",
    name: "Mozilla Developer Network"
  }
  const card2 =
  {
    link: "https://www.w3schools.com/css/css_align.asp",
    name: "W3 Schools"
    };
  const card3 = {
    link: "https://stackoverflow.com/questions/2281087/center-a-div-in-css",
    name: "Stack Overflow"
  };
  return (
    <section className={styles['cards']}>
      <Card link={card1.link} name={card1.name}/>
      <Card link={card2.link} name={card2.name}/>
      <Card link={card3.link} name={card3.name}/>
    </section>
  );
}