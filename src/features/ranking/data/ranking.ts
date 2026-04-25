export const RANKING = (() => {
  const names = ['Rafael Oliveira','Thiago Almeida','Ana Martins','Carlos Silva','Julia Mendes','Pedro Rocha','Lucas Ferreira','Mariana Santos','Diego Lima','Fernanda Costa','Bruno Nascimento','Isabela Souza','Gabriel Pereira','Larissa Rodrigues','Matheus Barbosa','Juliana Ferreira','Vinícius Araújo','Amanda Gomes','Felipe Cardoso','Camila Ribeiro','Leonardo Dias','Beatriz Nunes','Ricardo Melo','Patrícia Lopes','Eduardo Martins','Letícia Oliveira','Gustavo Santos','Natália Cruz','André Moreira','Daniela Alves','Henrique Costa','Priscila Lima','Rodrigo Souza','Tatiana Rocha','Fábio Teixeira','Carolina Vieira','Marcos Paulo','Vanessa Mendes','João Victor','Aline Barros','Renato Freitas','Bianca Torres','Caio Monteiro','Débora Reis','Igor Pinto','Raquel Duarte','Leandro Carvalho','Sabrina Machado','Thiago Ramos','Cláudia Nogueira','Samuel Correia','Jéssica Campos','Alex Ferreira','Luciana Azevedo','Roberto Fonseca','Emanuela Castro','William Batista','Simone Cardoso','Fernando Braga','Adriana Farias','Luiz Henrique','Luana Pires','Victor Hugo','Milena Borges','Davi Cunha','Karina Medeiros','Lucas Andrade','Rafaela Pereira','Pablo Moura','Elisa Tavares','Nicolas Brito','Marina Guimarães','Cauã Rezende','Letícia Sampaio','Otávio Rangel','Manuela Valente','Pietro Lacerda','Helena Guedes','Benjamim Serra','Alice Amorim','Lorenzo Vasconcelos','Clara Magalhães','Ian Siqueira','Valentina Bastos','Miguel Assunção','Laura Pinheiro','Arthur Queiroz','Sophia Montiel','Noah Andrade','Heloísa Franco','Bernardo Figueiredo','Emanuelly Xavier','Davi Lucca Gonçalves','Melissa Araujo','Enzo Cabral','Cecília Dantas','Gael Esteves','Eloá Marques','Samuel Aguiar','Lívia Teixeira'];
  const r: { pos: number; name: string; xp: number; color: number; articles: number; trilhas: number; trend: number; isMe: boolean }[] = [];
  for (let i = 0; i < 100; i++) {
    const xp = Math.max(200, 5840 - Math.round(i * 56 + Math.random() * 20));
    r.push({
      pos: i + 1,
      name: names[i] || 'Membro #' + (i+1),
      xp,
      color: (i % 7) + 1,
      articles: Math.max(0, 15 - Math.floor(i / 4) + Math.floor(Math.random() * 3)),
      trilhas: Math.max(0, 7 - Math.floor(i / 8) + Math.floor(Math.random() * 2)),
      trend: i < 3 ? 0 : [2, 1, 0, -1, -2, 3, 1, 0, -1, 2][i % 10],
      isMe: i === 6,
    });
  }
  return r;
})();
