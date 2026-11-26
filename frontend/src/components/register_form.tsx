export default function RegisterForm() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <h2>Rejestracja</h2>

      <input type="text" placeholder="Nazwa użytkownika" required />
      <input type="email" placeholder="E-mail" required />
      <input type="password" placeholder="Hasło" required />
      <input type="password" placeholder="Powtórz hasło" required />

      <button type="submit">Zarejestruj się</button>
    </form>
  );
}