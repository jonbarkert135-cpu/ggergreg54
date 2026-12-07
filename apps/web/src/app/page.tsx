import { brand } from "@forge/shared";

export default function Home() {
  return (
    <main>
      <h1>{brand.name}</h1>
      <p>{brand.slogan}</p>
    </main>
  );
}
