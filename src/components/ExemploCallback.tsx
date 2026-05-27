import { useState, useCallback } from 'react';
function App() {
  const [contador, setContador] = useState(0);
  const [texto, setTexto] = useState('');
  // Exemplo: função que depende de 'contador' e é memorizada
  const incrementarComTexto = useCallback(() => {
    setContador((c) => c + 1);
    alert(`Valor atual do texto: ${texto}`);
  }, [texto]);
  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: 16, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Exemplo: useCallback </h2>
      <p>Contador: {contador}</p>
  <button onClick={incrementarComTexto} style={{ padding: 8, fontSize: 16 }}>Incrementar</button>
      <hr />
      <input
        value={texto}
        onChange={e => setTexto(e.target.value)}
        placeholder="Digite algo..."
        style={{ padding: 8, fontSize: 16, marginTop: 16 }}
      />
      <p>Texto: {texto}</p>
    </div>
  );
}
export default App;