import './App.css';
import { useReducer } from 'react';
// Exemplo simples de useReducer: Contador
type Estado = { contador: number };
type Acao = { type: 'INCREMENTAR' } | { type: 'DECREMENTAR' } | { type: 'ZERAR' };
const estadoInicial: Estado = { contador: 0 };
function reducer(state: Estado, action: Acao): Estado {
  switch (action.type) {
    case 'INCREMENTAR':
      return { contador: state.contador + 1 };
    case 'DECREMENTAR':
      return { contador: state.contador - 1 };
    case 'ZERAR':
      return { contador: 0 };
    default:
      return state;
  }
}
function App() {
  const [state, dispatch] = useReducer(reducer, estadoInicial);
  return (
    <div style={{ width: '100vw', margin: '2rem auto', padding: 16, border: '1px solid #ccc', borderRadius: 8, textAlign: 'center' }}>
      <h2>Exemplo simples: Contador com useReducer</h2>
      <p style={{ fontSize: 32 }}>{state.contador}</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
        <button onClick={() => dispatch({ type: 'DECREMENTAR' })}>-</button>
        <button onClick={() => dispatch({ type: 'ZERAR' })}>Zerar</button>
        <button onClick={() => dispatch({ type: 'INCREMENTAR' })}>+</button>
      </div>
    </div>
  );
}
export default App;