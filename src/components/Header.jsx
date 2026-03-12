// props

export default function Header({ title, subtitle, version }) {
  return (
    <header>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <p>{version}</p>
    </header>
  );
}
