import Link from "next/link";
import { vagas } from "@/data/vagas";
import styles from "../page.module.css";

export default function ListaDeVagas() {
  return (
    <main className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Vagas disponíveis</h1>

        <p className={styles.subtitle}>
          Confira as oportunidades disponíveis.
        </p>

        <ul className={styles.list}>
          {vagas.map((vaga) => (
            <li className={styles.item} key={vaga.id}>
              <Link
                className={styles.link}
                href={`/vagas/${vaga.id}`}
              >
                <h2 className={styles.jobTitle}>
                  {vaga.titulo}
                </h2>

                <div className={styles.jobInfo}>
                  <span>ID: {vaga.id}</span>
                  <p><Link href={`/empresas/${vaga.empresaSlug}`}>{vaga.empresa}</Link></p>
                  <span className={styles.badge}>
                    Ver vaga
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}