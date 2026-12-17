import React from "react";

interface ProjetoCardProps {
  titulo: string;
  descricao: string;
  tecnologias: string[];
}

export const ProjetoCard: React.FC<ProjetoCardProps> = ({
  titulo,
  descricao,
  tecnologias,
}) => {
  return (
    <article>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
      <p>
        <strong>Tecnologias:</strong> {tecnologias.join(", ")}
      </p>
    </article>
  );
};
