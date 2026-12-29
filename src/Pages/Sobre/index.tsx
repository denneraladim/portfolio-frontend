import { FaCss3, FaHtml5, FaJs, FaReact } from 'react-icons/fa';
import styles from './Sobre.module.scss'
import Foto from './images/denner.png'
import { SiExpress, SiNeon, SiNodedotjs, SiPostgresql, SiPrisma, SiRender, SiTypescript, SiVercel } from 'react-icons/si';

import { Fragment } from 'react';

const grupos = [
    {
        titulo: 'Front-end',
        techs: [
            { nome: 'HTML', Icone: FaHtml5 },
            { nome: 'CSS', Icone: FaCss3 },
            { nome: 'JavaScript', Icone: FaJs },
            { nome: 'TypeScript', Icone: SiTypescript },
            { nome: 'React', Icone: FaReact },
        ],
    },
    {
        titulo: 'Back-end',
        techs: [
            { nome: 'Node.js', Icone: SiNodedotjs },
            { nome: 'Express', Icone: SiExpress },
        ],
    },
    {
        titulo: 'Banco de dados',
        techs: [
            { nome: 'PostgreSQL', Icone: SiPostgresql },
            { nome: 'Prisma', Icone: SiPrisma },
            { nome: 'Neon', Icone: SiNeon },
        ],
    },
    {
        titulo: 'Hospedagem',
        techs: [
            { nome: 'Render', Icone: SiRender },
            { nome: 'Vercel', Icone: SiVercel },
        ],
    },
];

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
                {grupos.map((grupo) => (
                    <Fragment key={grupo.titulo}>
                        <h4>{grupo.titulo}</h4>
                        <ul className={styles.icones}>
                            {grupo.techs.map(({ nome, Icone }) => (
                                <li key={nome} className={styles.tech}>
                                    <Icone className={styles.icone} aria-hidden="true"/>
                                    {nome}
                                </li>
                            ))}
                        </ul>
                    </Fragment>
                ))}
           </div>
        </section>
    )
}

export default Sobre;