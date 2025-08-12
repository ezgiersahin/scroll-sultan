import React, { useLayoutEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import styles from './style.module.css';

const phrases = [
    "Müziğin bir enstrümandan çıkan tınıyla kalplere dokunduğu an vardır…",
    "İşte Sultan Enstrüman,tam da bu anların peşinde usta ellerde şekillenen bir tutkunun adıdır",
    " Türkiye’nin kalbinde, her bir ağacın damarında saklı melodiyi hisseden ustalarımız",
    "yalnızca bir enstrüman değil, bir ömür boyu eşlik edecek en yakın arkadaşlarınızı üretir. ",
    // BU SATIR GÜNCELLENDİ
    <>Bu yolculuğun kaptanı ise, ud dünyasının yaşayan efsanesi <em style={{ fontWeight: 'bold', color: '#f0c36b' }}>Yıldırım Palabıyık</em>.</>,
    "Onun rehberliğinde, her yıl dünyanın dört bir yanından özenle seçilen en kaliteli ağaçlar, nefes kesici tasarımlara dönüşür."
  ];
  
export default function Index() {
  
  return (
    <div className={styles.description} >
        {
            phrases.map( (phrase, index) => {
                return <AnimatedText key={index}>{phrase}</AnimatedText>
            })
        }
    </div>
  )
}

function AnimatedText({children}) {
    const text = useRef(null);

    useLayoutEffect( () => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.from(text.current, {
            scrollTrigger: {
                trigger: text.current,
                scrub: true,
                start: "0px bottom",
                end: "bottom+=400px bottom",
            },
            opacity: 0,
            left: "-200px",
            ease: "power3.Out"
        })
    }, [])

    return <p ref={text}>{children}</p>
}