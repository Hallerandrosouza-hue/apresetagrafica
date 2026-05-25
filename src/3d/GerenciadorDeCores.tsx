import { useState } from "react";

export default function useGerenciadorDeCores() {
  const [cores, setCores] = useState({
    lataria: '#E85C1A',
    teto: '#1C1C1E',
  });

  const MudarCorPeca = (peca: string, novaCor: string) => {
    setCores((estadoAntigo) => ({
      ...estadoAntigo,
      [peca]: novaCor,
    }));
  };

  const ResetarCores = () => {
    setCores({
      lataria: '#E85C1A',
      teto: '#1C1C1E',
    });
  };

  return {
    cores,
    MudarCorPeca,
    ResetarCores,
  };
}
