// Nome, palavra-chave e pergunta "na prática" de cada ficha do Tarô por Dentro, na ordem do material.
const M=`O Louco|Começo|Que primeiro passo posso dar com consciência?
O Mago|Iniciativa|O que já está ao meu alcance?
A Sacerdotisa|Escuta|O que ainda preciso escutar?
A Imperatriz|Criação|O que está amadurecendo com cuidado?
O Imperador|Estrutura|Qual limite dá sustentação ao projeto?
O Hierofante|Aprendizado|Que saber posso estudar criticamente?
Os Enamorados|Escolha|Que escolha combina com meus valores?
O Carro|Direção|Para onde estou conduzindo minha energia?
A Força|Coragem|Onde a gentileza pode ser mais forte que o impulso?
O Eremita|Pesquisa interior|Que resposta exige tempo a sós?
A Roda da Fortuna|Ciclo|O que mudou sem depender de mim?
A Justiça|Equilíbrio|Quais fatos e responsabilidades preciso considerar?
O Enforcado|Outra perspectiva|O que muda se eu olhar de outro lugar?
A Morte|Encerramento|O que já cumpriu seu ciclo?
A Temperança|Composição|Que elementos preciso equilibrar?
O Diabo|Vínculo e desejo|Que padrão me prende e qual parte posso mudar?
A Torre|Ruptura|Que certeza precisa ser revista?
A Estrela|Esperança|O que posso renovar hoje, com esperança e realismo?
A Lua|Incerteza|O que sei e o que estou imaginando?
O Sol|Clareza|O que posso celebrar ou compartilhar?
O Julgamento|Chamado|O que aprendi e como respondo agora?
O Mundo|Integração|Que ciclo da minha vida se completa agora?`;
const N={Paus:`Faísca|Qual ideia merece uma primeira ação concreta?
Planejamento|Que rota merece preparação?
Expansão|O que já está em movimento?
Celebração|Qual conquista posso reconhecer?
Competição|Qual divergência é produtiva?
Reconhecimento|O que foi visto e valorizado?
Posição|O que vale defender agora?
Rapidez|O que exige resposta ágil?
Persistência|Que limite permite continuar?
Carga|O que posso dividir ou simplificar?
Curiosidade|O que quero aprender fazendo?
Impulso|Qual movimento precisa de direção?
Confiança|Como posso liderar com calor?
Visão|Que visão precisa de execução?`,Copas:`Abertura|Que emoção está surgindo?
Encontro|Existe troca equilibrada?
Amizade|Quem compartilha esta conquista?
Desinteresse|O que estou deixando de notar?
Perda|O que se perdeu e o que restou?
Memória|Que memória ajuda no presente?
Possibilidades|O que é desejo e o que é viável?
Despedida|O que já não combina comigo?
Satisfação|O que já me satisfaz?
Pertencimento|Que relação merece cuidado contínuo?
Sensibilidade|Que sentimento merece linguagem?
Convite|Qual convite posso fazer com clareza?
Escuta|Como ouvir sem me apagar?
Maturidade emocional|Como unir emoção e critério?`,Espadas:`Lucidez|Qual fato é essencial?
Impasse|Que dado falta para escolher?
Ferida|Que verdade machuca e precisa de cuidado?
Repouso|Que pausa ajuda a pensar?
Disputa|O que essa vitória custa?
Travessia|Que mudança traz mais calma?
Estratégia|Estou sendo claro comigo e com outros?
Limite mental|Que opção ainda não investiguei?
Preocupação|Que parte é fato e que parte é receio?
Esgotamento|O que terminou de fato?
Observação|Que hipótese preciso testar?
Decisão veloz|Minha pressa ajuda ou atrapalha?
Discernimento|Que limite precisa ser dito?
Critério|Quais critérios tornam a decisão justa?`,Ouros:`Oportunidade|Que recurso novo posso cultivar?
Ajuste|O que precisa ser reorganizado?
Ofício|De quem preciso para fazer melhor?
Segurança|O que protejo por necessidade ou medo?
Escassez|Que ajuda está disponível?
Troca|A troca é justa para todos?
Espera|O que já cresceu e o que falta?
Prática|Qual habilidade melhora com treino?
Autonomia|Que independência conquistei?
Legado|O que quero sustentar no futuro?
Estudo prático|Que habilidade precisa de base?
Constância|Qual rotina vale manter?
Cuidado material|Que recurso precisa de atenção?
Gestão|Como usar recursos com sabedoria?`};
const V=['Ás','Dois','Três','Quatro','Cinco','Seis','Sete','Oito','Nove','Dez','Pajem','Cavaleiro','Rainha','Rei'];
const CARTAS=M.split('\n').map(l=>{const[n,k,q]=l.split('|');return{n,k,q,g:'Maiores'}});
for(const s in N)N[s].split('\n').forEach((l,i)=>{const[k,q]=l.split('|');CARTAS.push({n:V[i]+' de '+s,k,q,g:s})});
// Carta de 2027: soma dos algarismos de dia, mês e ano; acima de 22, soma de novo (22 é O Louco). Igual à tabela do guia.
const soma=x=>[...String(x)].reduce((a,b)=>a+ +b,0);
const cartaDoAno=(d,m)=>{let s=soma(d)+soma(m)+11;while(s>22)s=soma(s);return s%22};
