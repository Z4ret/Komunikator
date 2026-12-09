export default function LoginForm() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <h2>Logowanie</h2>

      <input type="email" placeholder="E-mail" required />
      <input type="password" placeholder="Hasło" required />

      <button type="submit">Zaloguj się</button>
    </form>
  );
}