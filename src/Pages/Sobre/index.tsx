import { FaCss3, FaHtml5, FaJs, FaReact } from 'react-icons/fa';
import { FaSass } from "react-icons/fa6";
import styles from './Sobre.module.scss'
import Foto from './images/denner.png'
import { SiExpress, SiNodedotjs, SiPostgresql, SiPrisma, SiTypescript } from 'react-icons/si';

import { Fragment } from 'react';

const grupos = [
    {
        titulo: 'Front-end',
        techs: [
            { nome: 'HTML', Icone: FaHtml5 },
            { nome: 'CSS', Icone: FaCss3 },
            { nome: 'Sass', Icone: FaSass },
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
        titulo: 'Banco de dados e ORM',
        techs: [
            { nome: 'PostgreSQL', Icone: SiPostgresql },
            { nome: 'Prisma', Icone: SiPrisma }
        ],
    }
];

function Sobre() {
    return (
        <section className={styles.sobre}>
            <section className={styles.bio}>
                <img src={Foto} alt="Foto de Denner Aladim" className={styles.Foto} />
                <div className={styles.textos}>
                    <h1>Sobre</h1>
                    <p>Sou <span>Denner Aladim</span><br />
                        <strong>Desenvolvedor Full-Stack</strong></p>
                    <p>Focado em aplicações web com TypeScript, React, Node.js e PostgreSQL. Gosto de transformar requisitos em interfaces responsivas, APIs seguras e bancos bem modelados, do protótipo ao deploy. Busco minha primeira oportunidade profissional para evoluir em código, arquitetura e trabalho em equipe.</p>

                </div>
            </section>
            <section className={styles.techs}>
                <h3>Techs</h3>
                {grupos.map((grupo) => (
                    <Fragment key={grupo.titulo}>
                        <h4>{grupo.titulo}</h4>
                        <ul className={styles.icones}>
                            {grupo.techs.map(({ nome, Icone }) => (
                                <li key={nome} className={styles.tech}>
                                    <Icone className={styles.icone} aria-hidden="true" />
                                    {nome}
                                </li>
                            ))}
                        </ul>
                    </Fragment>
                ))}
            </section>
        </section>
    )
}

export default Sobre;