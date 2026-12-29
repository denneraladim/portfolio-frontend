import { FaCss3, FaHtml5, FaJs, FaReact } from 'react-icons/fa';
import styles from './Sobre.module.scss'
import Foto from './images/denner.png'
import { SiExpress, SiNeon, SiNodedotjs, SiPostgresql, SiPrisma, SiRender, SiTypescript, SiVercel } from 'react-icons/si';


function Sobre(){
    return (
        <section className={styles.sobre}>
           <div className={styles.bio}>
            <img src={Foto} alt="Foto"  className={styles.Foto}/>
             <div className={styles.textos}>
                <h2>Sobre</h2>
                <p>Sou <span>Denner Aladim</span><br/>
                <strong>Desenvolvedor Full-Stack</strong></p>
                <p>Trabalho com Desenvolvimento Web.</p>
                <p>Busco oportunidades para iniciar minha carreira e contribuir de forma significativa para projetos inovadores.</p>
                <p>Embora eu ainda não tenha experiência profissional na área, estou determinado a aprender e crescer em um ambiente colaborativo.</p>
             </div>
           </div>
           <div className={styles.techs}>
                <h3>Techs</h3>
                 <h4>Front-end</h4>
                 <div className={styles.icones}>
                    <FaHtml5 className={styles.icone} title="HTML"/>
                    <FaCss3 className={styles.icone} title="CSS"/>
                    <FaJs className={styles.icone} title="JavaScript"/>
                    <SiTypescript className={styles.icone} title="TypeScript"/>
                    <FaReact className={styles.icone} title="React"/>
                 </div>
                 <h4>Back-end</h4>
                 <div className={styles.icones}>
                    <SiNodedotjs className={styles.icone} title="Node.js"/>
                    <SiExpress className={styles.icone} title="Express"/>
                    <SiPostgresql className={styles.icone} title="PostgreSQL"/>
                    <SiPrisma className={styles.icone} title="Prisma"/>
                    <SiNeon className={styles.icone} title="Neon"/>
                 </div>
                 <h4>Hospedagem</h4>
                 <div className={styles.icones}>
                    <SiRender className={styles.icone} title="Render"/>
                    <SiVercel className={styles.icone} title="Vercel"/>
                 </div>
           </div>
        </section>
    )
}

export default Sobre;