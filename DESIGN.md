# Campo de Marte — prévia de instalação

Direção pedida por Vitor: céu, logo à esquerda e dirigível CDM-14 à direita; dois caminhos de launcher com pacote correspondente, aviso Java e acesso ao servidor.

Usar Manrope e Space Grotesk existentes; monospace nos títulos e ações do painel de instalação, inspirado no menu do jogo. Cores: petróleo #17363d, creme #fff8e9, pedra #80807d, sálvia #c0dfa6. Cards escuros com cantos retos, borda 2px e relevo; espaçamento base 8px; ações com altura mínima 48px. Chamada amarela inclinada junto à logo. Um estilo de seta textual, sem biblioteca de ícones.

Desktop: painel 56%, dirigível 44%. Tablet: arte menor, cards lado a lado. Celular: dirigível centralizado abaixo da logo, "Enviar link para o PC" e cards lado a lado (empilham abaixo de ~350px). Respeitar movimento reduzido. Dado sem confirmação aparece como indisponível, nunca link inventado.

Captura real: MINE ENEAS/screenshots/2026-12-13_12.36.55.png (Drive fornecido por Vitor). Vídeo cdm.base.mp4 identificado para avaliação posterior. Vídeos voltaram a pedido do Enéias (14/12/2026); não restaurar a lista de mods.

Tokens: design-tokens.json (DTCG 2025.10). Cores fixas do hub no bloco :root de hub.css, iguais nos dois temas. Texto mínimo 12px. Logo em caixa 2.8:1 com recuo fluido; frase amarela presa à logo (top 80%, tamanho em cqi).

Pedidos do Enéias aplicados em 21/12/2026: requisitos em destaque com frases do modpack, carrossel de 10 capturas (assets/galeria), 6 vídeos (pôster local, YouTube só ao clicar), grupo de WhatsApp com QR no lugar do Discord, créditos e "Nos vemos do outro lado" como texto final. Música: botão no canto superior, nunca toca sozinha; fica sempre no mesmo lugar da tela, ligado ou desligado. Céu novo, personagem (alter-ego.webp) no fechamento e logo maior no rodapé, também enviados por ele.

Equilíbrio (21/12/2026, pedido do Vitor): toda seção usa a mesma margem lateral, --gutter em main.css (20px no celular). Ordem: abertura, requisitos, mundo, vídeos, dúvidas, comunidade e crédito, despedida. Crédito só do Enéias, um nome, com assets/eneias.webp (recorte da foto que ele mandou e liberou em 21/12/2026); não citar o criador do site. No celular, capturas e vídeos deslizam para o lado e o QR some, fica o botão do grupo.

Celular (21/12/2026, pedido do Vitor): o jogo não instala no celular, então a primeira ação em aparelho de toque é mandar o link ao PC (compartilhamento do sistema; sem ele, copia o link). Escondido no computador. Logo e dirigível têm versão menor via srcset (-1200 e -720).

## Aviões e segredos

- Aviões em pixel art (`assets/aviao-laranja.png`, 8 quadros de 56x43; `assets/aviao-verde.png`, 8 de 62x37; `assets/fumaca.png`, 6 de 34x9), hélice, tremor das peças e fumaça animados com `steps()`. O tamanho é `--px` em `hub.css`: só número inteiro, senão embaça.
- Dois aviões cruzam o céu atrás do conteúdo (`.planes`, z-index -3), um por vez; no celular só o laranja. Param com "Pausar animações"; com movimento reduzido, um fica parado à vista.
- `eggs.js`: frase da logo (`#splash`), diário de bordo (`#airship` abre `#logbook`), avião (dá um looping) e onça (`#ounce`, corações). Cada um libera uma conquista no `#toast`; o total fica em `localStorage` (`mine-secrets`).
- O diário só cita mods que estão no `.mrpack`. Ao trocar o pacote, conferir de novo.
- `.hub-layout` não recebe clique, só os filhos: é o que deixa tocar no avião que passa atrás.
- Som do motor: sintetizado em `eggs.js` (Web Audio, sem arquivo). Toca baixo quando um avião passa com o botão de som ligado, ou ao tocar no avião. Nunca começa sozinho; para com "Pausar animações".

## Descida em pixel art

A página desce o mundo ao rolar. `.layered` põe a camada no topo da seção: `camada-grama.png` (requisitos), `camada-pedra.png` (mundo), `camada-funda.png` (vídeos), `camada-lava.png` (dúvidas). 192x20 px, exibidas em 3x no PC e 2x no celular.

- `.ic` com `--i` de 0 a 15 escolhe o ícone em `icones.png` (16x16, só em 2x ou 3x): pena, mundo, escudo, chave, engrenagem, caveira, torre, portal, CPU, RAM, placa de vídeo, picareta, esmeralda, alerta, coração, SSD.
- Capturas em moldura de madeira com legenda em placa. A barra de rolagem saiu; `.route` leva o avião laranja até a foto atual e mostra "5 / 10" (`syncRoute` em `app.js`). O avião é um `input range` invisível por cima do desenho: arrasta com mouse e dedo, anda uma foto por vez nas setas do teclado e pousa na foto mais próxima ao soltar.
- Dúvidas em painéis com o piloto falando; fogueira de 4 quadros na comunidade, que obedece "Pausar animações" e movimento reduzido; foto do Enéias em moldura dourada.
- Tudo desenhado para este site, sem textura da Mojang.
- Logos oficiais `modrinth.svg` e `freesm.svg` ao lado do nome nos cartões dos launchers, sem alterar cor nem forma.

## Tutorial e ícone da aba

- `#instalar`, logo depois dos requisitos: dois painéis (Modrinth e Freesm), 5 passos numerados cada, e a faixa do servidor no fim. O link "Primeira vez?" na abertura leva até lá.
- Nomes de botões do Freesm conferidos na tradução pt-BR do Prism Launcher, de onde ele vem: Contas, Adicionar instância, Importar, Iniciar.
- `.copy-server`: qualquer botão com essa classe copia o endereço do servidor.
- `icone-aba.png`: dirigível "14" em pixel art 16x16 ampliado 12x (192px, para o Chrome do celular). O letreiro inteiro não se lê nesse tamanho.
- Vídeos no celular: barquinho sobre ondas (`.route.boat`) desliza a fila. No PC os vídeos ficam todos à vista e ele some. Fotos e vídeos usam a mesma função `ride()` em `app.js`.
