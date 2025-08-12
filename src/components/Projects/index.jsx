import React, { useState, useLayoutEffect, useRef } from 'react'
import styles from './style.module.css';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const projects = [
    {
        title: "Türk Lavtası",
        src: "site2.jpg"
    },
    {
        title: "Türk Lavtası",
        src: "site_sultan-009.jpg"
    },
    {
        title: "Türk Lavtası",
        src: "site_sultan-588.jpg"
    },
    {
        title: "Miniques Lagoons",
        src: "site_sultan-494.jpg"
    },
]

export default function Index() {

    const [selectedProject, setSelectedProject] = useState(0);
    const container = useRef(null);
    const imageContainer = useRef(null);

    useLayoutEffect( () => {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.create({
            trigger: imageContainer.current,
            pin: true,
            start: "top-=100px",
            end: document.body.offsetHeight - window.innerHeight - 50,
        })
    }, [])

    return (
        <div ref={container} className={styles.projects}>
            <div className={styles.projectDescription}>
                <div ref={imageContainer} className={styles.imageContainer}>
                    <Image 
                        src={`/images/${projects[selectedProject].src}`}
                        fill={true}
                        alt="project image"
                        priority={true}
                    />
                </div>
                <div className={styles.column}>
                    <p>"Amiral gemimiz Ud, yalnızca Orta Doğu’nun sahnelerinde değil, dünyanın dört bir yanındaki 28 ülkenin sanatçılarıyla hayat bulur. Her tınısı, farklı coğrafyalardan kalplere uzanır; her notasına usta ellerin emeği, sanatçının ruhu karışır. Bugün, sayısız distribütörümüzle Türkiye’nin en büyük el yapımı müzik aleti üreticisi olmanın gururunu taşıyoruz."
                        En büyük başarı hikayemiz, dünyanın dört bir yanında sahnelerde yankılanan notalarda, bir müzisyenin gülümsemesinde, bir sanatçının “işte bu” dediği anda gizlidir. Ve biz biliyoruz ki… Her yeni gün, bu hikayeyi geleceğe taşıyan yepyeni bir melodinin başlangıcıdır.
                    </p>
                </div>
            </div>

            <div className={styles.projectList}>
                {
                    projects.map( (project, index) => {
                        return <div key={index} onMouseOver={() => {setSelectedProject(index)}} className={styles.projectEl}>
                            <h2>{project.title}</h2>
                        </div>
                    })
                }
            </div>
        </div>
    )
}
