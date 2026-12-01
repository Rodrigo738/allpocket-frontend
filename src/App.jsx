import { useEffect, useState } from "react";

const API_URL = "http://localhost:8000/api/dashboard";

const DADOS_FALLBACK = [
  { id: 1, nome: "Voltix", seed: "voltix-01", raridade: "Raro", nivel: 4 },
  { id: 2, nome: "Kurobot", seed: "kurobot-02", raridade: "Épico", nivel: 7 },
  { id: 3, nome: "AegisCore", seed: "aegiscore-03", raridade: "Comum", nivel: 2 },
];

export default function App() {
  const [mostroalls, setMostroalls] = useState([]);
  const [aCarregar, setACarregar] = useState(true);
  const [avisoApi, setAvisoApi] = useState("");

  useEffect(() => {
    async function carregarDados() {
      setACarregar(true);
      setAvisoApi("");

      try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) {
          throw new Error("Resposta da API sem sucesso");
        }

        const dados = await resposta.json();
        const lista = Array.isArray(dados) ? dados : dados.mostroalls || [];

        setMostroalls(
          lista.map((item, idx) => ({
            id: item.id ?? idx + 1,
            nome: item.nome ?? item.name ?? `Mostroall #${idx + 1}`,
            seed: item.seed ?? item.nome ?? `seed-${idx + 1}`,
            raridade: item.raridade ?? "Comum",
            nivel: item.nivel ?? 1,
          }))
        );
      } catch {
        setAvisoApi(
          "API local não disponível no momento — a mostrar dados locais de apoio com imagens reais da DiceBear."
        );
        setMostroalls(DADOS_FALLBACK);
      } finally {
        setACarregar(false);
      }
    }

    carregarDados();
  }, []);

  return (
    <main style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1>Allpocket — Listagem do Protótipo</h1>

      {avisoApi && <p style={{ color: "#b45309" }}>{avisoApi}</p>}

      {aCarregar ? (
        <p>A carregar dados...</p>
      ) : mostroalls.length === 0 ? (
        <p>Sem itens para mostrar.</p>
      ) : (
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          {mostroalls.map((item) => (
            <article
              key={item.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "16px",
                width: "180px",
              }}
            >
              <img
                src={`https://api.dicebear.com/7.x/bottts/svg?seed=${item.seed}`}
                alt={item.nome}
                width={90}
                height={90}
              />
              <h2>{item.nome}</h2>
              <p>Raridade: {item.raridade}</p>
              <p>Nível: {item.nivel}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}