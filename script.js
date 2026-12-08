/* ========================================
   MENU DO CELULAR
======================================== */

function abrirMenu() {
  const nav = document.querySelector("nav");

  if (!nav) return;

  const menuAberto = nav.style.display === "flex";

  if (menuAberto) {
    nav.style.display = "none";
    return;
  }

  Object.assign(nav.style, {
    display: "flex",
    flexDirection: "column",
    position: "absolute",
    top: "70px",
    right: "0",
    background: "#ffffff",
    padding: "25px",
    width: "200px",
    boxShadow: "0 5px 20px #00000020",
    zIndex: "1001",
  });
}

/* Fecha o menu após clicar em um link no celular */
document.querySelectorAll("nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    if (window.innerWidth <= 900) {
      const nav = document.querySelector("nav");

      if (nav) {
        nav.style.display = "none";
      }
    }
  });
});

/* ========================================
   DADOS DOS DOCES
======================================== */

const docesCastoldi = {
  "Doces gourmet": {
    descricao:
      "Doces artesanais com sabores variados. Consulte os sabores e recheios disponíveis.",
    emoji: "🍬",
  },

  "Morango especial": {
    descricao:
      "Uma combinação deliciosa de morango e chocolate, preparada com muito carinho.",
    emoji: "🍓",
  },

  Branquinho: {
    descricao: "Doce cremoso à base de leite condensado e leite em pó.",
    emoji: "🥛",
  },

  "Chocolate branco": {
    descricao: "Doce suave e cremoso preparado com chocolate branco.",
    emoji: "🤍",
  },

  "Morango com chocolate": {
    descricao: "Morango fresquinho combinado com chocolate.",
    emoji: "🍓",
  },

  "Bolo especial": {
    descricao:
      "Bolos para momentos especiais. Consulte os sabores, recheios e tamanhos disponíveis.",
    emoji: "🎂",
  },

  "Bolos especiais": {
    descricao:
      "Bolos para momentos especiais. Consulte os sabores, recheios e tamanhos disponíveis.",
    emoji: "🎂",
  },

  Brigadeiro: {
    descricao: "Brigadeiro tradicional de chocolate, preparado artesanalmente.",
    emoji: "🍫",
  },

  "Especial Castoldi": {
    descricao:
      "Uma das nossas delícias especiais. Consulte os ingredientes e recheios disponíveis.",
    emoji: "🍓",
  },
};

/* ========================================
   ALERT PERSONALIZADO DOS DOCES
======================================== */

function pedirDoce(nomeDoce, descricaoDoce) {
  // Evita abrir vários alerts ao mesmo tempo
  const modalExistente = document.getElementById("modalDoce");

  if (modalExistente) {
    modalExistente.remove();
  }

  // Busca a descrição cadastrada para o doce
  const dadosDoce = docesCastoldi[nomeDoce] || {
    descricao: "Consulte os ingredientes e recheios disponíveis.",
    emoji: "🍓",
  };

  const descricaoFinal = descricaoDoce || dadosDoce.descricao;

  // Fundo escurecido
  const fundoModal = document.createElement("div");
  fundoModal.id = "modalDoce";

  Object.assign(fundoModal.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    backdropFilter: "blur(4px)",
    WebkitBackdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "10000",
    padding: "15px",
    boxSizing: "border-box",
    overflowY: "auto",
  });

  // Cartão branco
  const cartaoModal = document.createElement("div");

  Object.assign(cartaoModal.style, {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "400px",
    maxHeight: "90vh",
    overflowY: "auto",
    boxSizing: "border-box",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(84, 45, 50, 0.15)",
    fontFamily: "Arial, sans-serif",
    animation: "cartaoAparecer 0.3s ease-out",
  });

  // Ícone do doce
  const icone = document.createElement("div");
  icone.textContent = dadosDoce.emoji;

  Object.assign(icone.style, {
    fontSize: "45px",
    marginBottom: "10px",
  });

  // Título
  const titulo = document.createElement("h2");
  titulo.textContent = "Uma escolha deliciosa!";

  Object.assign(titulo.style, {
    color: "#ff4d6d",
    margin: "0 0 15px",
    fontSize: "1.5rem",
  });

  // Nome do doce
  const paragrafoNome = document.createElement("p");
  paragrafoNome.style.cssText = `
    color: #542d32;
    line-height: 1.6;
    font-size: 1.1rem;
    margin-bottom: 15px;
  `;

  paragrafoNome.append(document.createTextNode("Você escolheu: "));

  const nomeRosa = document.createElement("strong");
  nomeRosa.id = "nomeDoceRosa";
  nomeRosa.textContent = nomeDoce;
  nomeRosa.style.color = "#ff4d6d";

  paragrafoNome.appendChild(nomeRosa);

  // Quadro dos ingredientes
  const quadroIngredientes = document.createElement("div");

  Object.assign(quadroIngredientes.style, {
    backgroundColor: "#fff1f3",
    borderRadius: "12px",
    padding: "12px",
    marginBottom: "20px",
    textAlign: "left",
  });

  const tituloIngredientes = document.createElement("strong");
  tituloIngredientes.textContent = "🍫 O que vem nesse doce:";
  tituloIngredientes.style.color = "#ff4d6d";

  const descricao = document.createElement("p");
  descricao.id = "descricaoDoce";
  descricao.textContent = descricaoFinal;

  Object.assign(descricao.style, {
    color: "#542d32",
    lineHeight: "1.6",
    fontSize: "1rem",
    margin: "8px 0 0",
  });

  quadroIngredientes.append(tituloIngredientes, descricao);

  // Mensagem carinhosa
  const carinho = document.createElement("p");

  carinho.textContent =
    "Preparamos cada detalhe artesanalmente e com muito amor para deixar o seu momento ainda mais doce! ❤️";

  Object.assign(carinho.style, {
    color: "#542d32",
    lineHeight: "1.6",
    fontSize: "1.05rem",
    marginBottom: "25px",
  });

  // Botão do WhatsApp
  const botaoWhats = document.createElement("button");
  botaoWhats.id = "btnEnviarWhats";
  botaoWhats.type = "button";
  botaoWhats.textContent = "Encomendar pelo WhatsApp 💬";

  Object.assign(botaoWhats.style, {
    backgroundColor: "#ff4d6d",
    color: "#ffffff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "50px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(255, 77, 109, 0.3)",
    maxWidth: "100%",
  });

  // Monta o cartão
  cartaoModal.append(
    icone,
    titulo,
    paragrafoNome,
    quadroIngredientes,
    carinho,
    botaoWhats,
  );

  fundoModal.appendChild(cartaoModal);
  document.body.appendChild(fundoModal);

  // Encomenda pelo WhatsApp
  botaoWhats.addEventListener("click", function () {
    const numero = "555496707615";

    const mensagem =
      `Olá! Gostaria de encomendar o doce ${nomeDoce}.\n\n` +
      `Descrição: ${descricaoFinal}\n\n` +
      "Poderia me informar o preço e a disponibilidade? 😍🍓";

    const link =
      "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);

    window.open(link, "_blank");

    fundoModal.remove();
  });

  // Fecha ao clicar fora do cartão
  fundoModal.addEventListener("click", function (evento) {
    if (evento.target === fundoModal) {
      fundoModal.remove();
    }
  });

  // Fecha ao pressionar ESC
  function fecharComEsc(evento) {
    if (evento.key === "Escape") {
      fundoModal.remove();
      document.removeEventListener("keydown", fecharComEsc);
    }
  }

  document.addEventListener("keydown", fecharComEsc);

  // Remove o evento de ESC se o modal for fechado por outro meio
  const observador = new MutationObserver(function () {
    if (!document.body.contains(fundoModal)) {
      document.removeEventListener("keydown", fecharComEsc);
      observador.disconnect();
    }
  });

  observador.observe(document.body, {
    childList: true,
  });
}

/* ========================================
   BOTÃO GERAL DE ENCOMENDA
======================================== */

function fazerPedido() {
    const numero = "555499912535";


  const mensagem =
    "Olá! Gostaria de fazer uma encomenda na Doces Gourmet Castoldi. 🍰";

  const link =
    "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);

  window.open(link, "_blank");
}
