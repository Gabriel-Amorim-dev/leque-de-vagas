import Link from "next/link";

export default function VagasLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<main>
			{children}
		</main>
	);
}
