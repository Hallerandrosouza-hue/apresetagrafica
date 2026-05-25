import { createContext, useContext, useState } from "react";

interface TexturaConfig {
  url: string;
  escala: number;
  offset: [number, number];
}

interface TexturaContextType {
  texturas: Record<string, TexturaConfig>;
  setarTexturaPeca: (peca: string, url: string | null, config?: Partial<TexturaConfig>) => void;
  resetarPeca: (peca: string) => void;
}

const TexturaContext = createContext<TexturaContextType | undefined>(undefined);

export function TexturaProvider({ children }: { children: React.ReactNode }) {
  const [texturas, setTexturas] = useState<Record<string, TexturaConfig>>({});

  const setarTexturaPeca = (peca: string, url: string | null, config: Partial<TexturaConfig> = {}) => {
    if (!url) {
      setTexturas((prev) => {
        const novoEstado = { ...prev };
        delete novoEstado[peca];
        return novoEstado;
      });
      return;
    }
    setTexturas((prev) => ({
      ...prev,
      [peca]: {
        url,
        escala: config.escala ?? 1.5,
        offset: config.offset ?? [0, 0],
        ...config,
      },
    }));
  };

  const resetarPeca = (peca: string) => {
    setTexturas((prev) => {
      const novoEstado = { ...prev };
      delete novoEstado[peca];
      return novoEstado;
    });
  };

  return (
    <TexturaContext.Provider value={{ texturas, setarTexturaPeca, resetarPeca }}>
      {children}
    </TexturaContext.Provider>
  );
}

export const useGerenciadorDeTexturas = () => {
  const ctx = useContext(TexturaContext);
  if (!ctx) throw new Error("useGerenciadorDeTexturas must be used inside TexturaProvider");
  return ctx;
};
