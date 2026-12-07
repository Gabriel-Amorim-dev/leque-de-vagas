import Link from "next/link";
import { notFound } from "next/navigation";
import { vagas } from "@/data/vagas";
import styles from "./page.module.css";

export default async function PaginaDaVaga({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vaga = vagas.find((v) => v.id === id);
  if (!vaga) notFound();

  return (
    <article className={styles.article}>
      {/* Título e ficha: vêm prontos do servidor. Não mudam depois. */}
      <header className={styles.header}>
        <h1 className={styles.title}>{vaga.titulo}</h1>
        <p className={styles.meta}>
          <Link href={`/empresas/${vaga.empresaSlug}`}>{vaga.empresa}</Link>
          <span className={styles.separator}>·</span>
          <span>{vaga.area}</span>
          <span className={styles.separator}>·</span>
          <span>{vaga.senioridade}</span>
          <span className={styles.separator}>·</span>
          <span>{vaga.local}</span>
        </p>
      </header>
    </article>
  );
}