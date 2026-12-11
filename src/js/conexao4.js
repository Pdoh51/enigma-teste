// ================================================================================================================
// CONEXÃO 4  —  Após Boss 4 (UNO / Computador)
// Controlado por HiitsumoEstado3, chamado após boss4 estados 14 (Filmes) e 17 (Programas de TV)
// faseAtual === 4
// Ramo "Filmes"          -> HiitsumoEstado3 inicia em 1
// Ramo "Programas de TV" -> HiitsumoEstado3 inicia em 50
// Os dois ramos convergem no estado 100
// ================================================================================================================

function tickConexao4() {

    // ============================================================================================================
    // RAMO — FILMES (continuação depois de "... Que nostalgia, agora eu me lembrei." no boss4)
    // ============================================================================================================

    if (HiitsumoEstado3 === 1) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";

        digitarMensagemIntro("Eu assisti esses filmes até enjoar quando eu era mais nova! Decorei todas as falas de The Great Paradox.", "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 2) {
        digitarMensagemIntro("Eu devo parecer uma doida com tudo isso de filme sobre viagem no tempo…", "falaHiitsumoIntro", "corada");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 3) {
        digitarMensagemIntro("Meu pai é um cinéfilo, sabe? Eu costumava assistir alguns filmes com ele.", "falaHiitsumoIntro", "coradaDedo");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 4) {
        digitarMensagemIntro("Os filmes de viagem no tempo sempre me entretiam muito, foi na mesma época que meu pai começou a construir a máquina.", "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 5) {
        digitarMensagemIntro("Então eu comecei a estudar mais a fundo pra tentar ajudar ele.", "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 6) {
        digitarMensagemIntro("Nem tudo ocorreu como planejado mas…", "falaHiitsumoIntro", "triste");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 7) {
        digitarMensagemIntro("Não importa! Vamos assistir alguma coisa, boa escolha.", "falaHiitsumoIntro", "V");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 8) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo dá play em um episódio aleatório de The Great Paradox, uma série de comédia lançada em 2082 e finalizada em 2090. Parece ter sido famosa durante seu lançamento.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 9) {
        digitarMensagemIntro("(O enredo se baseia na vida de um estudante que usa sua máquina do tempo para consertar todos os mínimos problemas que ele enfrenta após mudar de casa.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 10) {
        digitarMensagemIntro("(Até agora, parece que ele tenta evitá-los ao invés de consertá-los, mas é um pouco engraçado. Hiitsumo ri bastante.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 11) {
        digitarMensagemIntro("(O rosto dela está vermelho. Ela põe a mão nos olhos e continua sorrindo.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 12) {
        digitarMensagemIntro("(Parece que ela precisou parar para limpar os olhos.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 13) {
        digitarMensagemIntro("(Ela olha diretamente para você, e não comenta sobre você já estar olhando para ela.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 14) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Gostou desse episódio?", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 15) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Sim, foi divertido."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Não prestei muita atenção."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado3 = 16; tickConexao4(); };
        opcB.onclick = () => { HiitsumoEstado3 = 17; tickConexao4(); };

    } else if (HiitsumoEstado3 === 16) {
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("Meu senso de humor é terrível, que bom que o seu também é.", "falaHiitsumoIntro", "rindo");
        HiitsumoEstado3 = 20;

    } else if (HiitsumoEstado3 === 17) {
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("Poxa, que pena.", "falaHiitsumoIntro", "feliz");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 18) {
        digitarMensagemIntro("Mas olha, eu tive uma ideia.", "falaHiitsumoIntro", "feliz");
        HiitsumoEstado3 = 20;

    } else if (HiitsumoEstado3 === 20) {
        digitarMensagemIntro("Na próxima, assistimos uma coisa que você gosta, que tal?", "falaHiitsumoIntro", "feliz");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 21) {
        digitarMensagemIntro("Tinham aqueles que a Graciane nos mostrou, deu pra ver que você gostava deles.", "falaHiitsumoIntro", "feliz");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 22) {
        digitarMensagemIntro("Era um da motosserra… e o outro que o prêmio era uma almofada…", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 23) {
        digitarMensagemIntro("Recomenda assistir um desses dois?", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 24) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Assista Chainsaw Man."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Assista Arcane."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado3 = 25; tickConexao4(); };
        opcB.onclick = () => { HiitsumoEstado3 = 25; tickConexao4(); };

    } else if (HiitsumoEstado3 === 25) {
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("Eu vou assistir, se quiser, depois podemos assistir juntos.", "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 26) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Você balança a cabeça e volta a assistir a série com Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado3 = 100;

    } else if (HiitsumoEstado3 === 50) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";

        digitarMensagemIntro("Eu precisava estudar bastante pra ajudar meu pai a construir a máquina, então eu tirei todas as minhas redes sociais para eu me focar ao máximo.", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 51) {
        digitarMensagemIntro("Meu pai não reclamava muito de filmes, e eu gostava. Mas eu queria algo que eu não precisasse prestar atenção também.", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 52) {
        digitarMensagemIntro("Eu percebi que ele não reclamava dos programas de TV, então eu ficava assistindo até tarde quando eu não queria estudar mesmo!", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 53) {
        digitarMensagemIntro("As vezes eu abria meus cadernos, anotava a data e aí passava o resto da noite assistindo a Graciane!", "falaHiitsumoIntro", "rindo");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 54) {
        digitarMensagemIntro("Esses negócios são muito bestas, não sei se você vai gostar, mas espero que sim! Vamos assistir.", "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 55) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo dá play num programa em que os participantes precisam atravessar um percurso com vários obstáculos.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 56) {
        digitarMensagemIntro("(O editor repetiu os clipes várias vezes para cada vez que algo dramático aparecia.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 57) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Assistindo um pouco agora, eu acho que eu deveria ter me esforçado um pouco mais antigamente…", "falaHiitsumoIntro", "triste");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 58) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Você não precisa se esforçar tanto."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"..."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado3 = 59; tickConexao4(); };
        opcB.onclick = () => { HiitsumoEstado3 = 68; tickConexao4(); };

    } else if (HiitsumoEstado3 === 59) {
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("Um pouco mais de maestria faz toda a diferença …", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 60) {
        digitarMensagemIntro("Não tenho como contar com mais nada além de mim mesma pra finalizar isso.", "falaHiitsumoIntro", "triste");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 61) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Você pode contar comigo."', "opcaoA");
        opcB.style.display = "none";
        opcA.onclick = () => { HiitsumoEstado3 = 62; tickConexao4(); };

    } else if (HiitsumoEstado3 === 62) {
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("...", "falaHiitsumoIntro", "triste");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 63) {
        digitarMensagemIntro("... É claro…", "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 64) {
        digitarMensagemIntro("... Obrigada…", "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 65) {
        digitarMensagemIntro("Bom, estamos perto das últimas engrenagens agora, e então não vai importar se eu deixei de estudar um ou dois dias a mais ou a menos.", "falaHiitsumoIntro", "V");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 66) {
        digitarMensagemIntro("Vamos continuar assistindo enquanto isso.", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 = 68;

    } else if (HiitsumoEstado3 === 68) {
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Vocês continuam assistindo normalmente.)", "falaHiitsumoIntro");
        HiitsumoEstado3 = 100;

    } else if (HiitsumoEstado3 === 100) {
        antesEspaco.pause();
        antesEspaco.loop = false;

        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Mas, passando a hora chegou o momento em que…)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 101) {
        digitarMensagemIntro("(TRUNK!)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 102) {
        duranteEspaco.play();
        duranteEspaco.loop = true;

        digitarMensagemIntro("(A máquina do tempo chegou no destino estabelecido por Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 103) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`Estamos aqui, ${nomePlayer}, e agora vamos ter um problema…`, "falaHiitsumoIntro", "beicinho");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 104) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("Hiitsumo dá duas batidas na parede da máquina do tempo e uma pequena janela aparece.", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 105) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Levei muito mais tempo pra implementar isso do que pode parecer!", "falaHiitsumoIntro", "coradaDedo");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 106) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Você se aproxima da janela e do lado de fora vê…)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 107) {
        digitarMensagemIntro("(Uma vastidão de estrelas, um pouco acima de você.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 108) {
        digitarMensagemIntro("(A terra, muito abaixo de você.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 109) {
        digitarMensagemIntro("(E um ponto brilhante e dourado, na altura dos seus olhos.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 110) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`A engrenagem está bem ali, ${nomePlayer}.`, "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 111) {
        digitarMensagemIntro("Eu já estive aqui e não consegui recuperar ela.", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 112) {
        digitarMensagemIntro("Mas, eu já me preparei pra essa situação!", "falaHiitsumoIntro", "nerd");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 113) {
        digitarMensagemIntro("Nós estamos lentamente indo em direção a ela,  mas isso não é suficiente.", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 114) {
        digitarMensagemIntro("Contemple…", "falaHiitsumoIntro", "bracoEsticado");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 115) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo mostra um enorme braço mecânico.)", "falaHiitsumoIntro", "bracoMecanico");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 116) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`Não precisa me elogiar, ${nomePlayer}, foi apenas muito conveniente, eu sei, eu sei.`, "falaHiitsumoIntro", "nerd");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 117) {
        digitarMensagemIntro("Vai ser moleza pra gente recuperar essa engrenagem com isso, não é verdade?", "falaHiitsumoIntro", "feliz");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 118) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo olha pela janela.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;
    } else if (HiitsumoEstado3 === 119) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Só precisa agarrar a engrenagem e desviar dos meteoros, muito fáci-", "falaHiitsumoIntro", "normal");

        HiitsumoEstado3 = 999; // estado de espera: cliques não fazem nada até o timer terminar
        setTimeout(() => { HiitsumoEstado3 = 120; tickConexao4(); }, 3000);

    } else if (HiitsumoEstado3 === 120) {
        digitarMensagemIntro("METEROROS??????", "falaHiitsumoIntro", "surpresaClassico");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 121) {
        // Transição rápida (fade pra preto) e entrada no minijogo
        if (typeof iniciarMinijogo !== "function") {
            console.warn("iniciarMinijogo() não existe ainda — adicione o jogo.js ao projeto.");
            return;
        }
        mensagem.style.display = "none";
        introducao.style.display = "none";
        fundo.style.display = "none";
        cabecaIntro.style.display = "none";

        const overlay = document.createElement("div");
        overlay.style.cssText = "position:fixed;inset:0;background:#000;opacity:0;transition:opacity .6s ease;z-index:9999;";
        document.body.appendChild(overlay);
        requestAnimationFrame(() => { overlay.style.opacity = "1"; });

        setTimeout(() => {
            iniciarMinijogo();
            overlay.style.opacity = "0";
            setTimeout(() => overlay.remove(), 650);
        }, 650);
    } else if (HiitsumoEstado3 === 130) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";

        digitarMensagemIntro("Está tudo bem ainda! A máquina aguenta essa pancadinha de nada!...", "falaHiitsumoIntro", "surpresa");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 131) {
        digitarMensagemIntro("... Ela precisa aguentar.", "falaHiitsumoIntro", "angustiada");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 132) {
        digitarMensagemIntro(`${nomePlayer}...`, "falaHiitsumoIntro", "triste");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 133) {
        digitarMensagemIntro(`${nomePlayer}, vamos ficar bem, eu prometo.`, "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 134) {
        digitarMensagemIntro("Ela deve ativar um paraquedas quando começar a cair.", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 135) {
        digitarMensagemIntro("Vamos fechar os olhos e…", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 136) {
        digitarMensagemIntro("...", "falaHiitsumoIntro", "angustiada");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 137) {
        digitarMensagemIntro(`${nomePlayer}, por favor, fecha os olhos...`, "falaHiitsumoIntro", "angustiada");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 138) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(A máquina rangeu com todas as suas engrenagens e parafusos querendo, desejando quebrar. Quase desistindo.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 139) {
        digitarMensagemIntro("(Você fecha os olhos e sente seus dedos se entrelaçando com os de Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 140) {
        digitarMensagemIntro("(O frio seria inesquecível. O frio que veio da mão dela e se espalhou até sua espinha. O frio que preencheu seu pulmão e saiu na sua respiração quando a máquina começou a cair.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 141) {
        digitarMensagemIntro("(Caindo. Caindo. Caindo. Seus ouvidos taparam-se com a diferença da pressão da atmosfera e seu corpo recuou.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 142) {
        digitarMensagemIntro("(Iniciando protocolo de emergência:)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 143) {
        digitarMensagemIntro("(Ativando em 3… 2… A-A-A-Ativando:)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 144) {
        digitarMensagemIntro("(Protocolo de emergência: 2. 1. Protocolo.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 145) {
        digitarMensagemIntro("(Você escuta Hiitsumo cochichar, mas não consegue entender o que ela disse. As mãos dela se agarram às suas com afinco.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 146) {
        digitarMensagemIntro("(Os alarmes soam com mais urgência. Não que isso fizesse diferença, pois você sente o peso da máquina como se fosse o seu próprio corpo acelerando com a gravidade.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 147) {
        digitarMensagemIntro("(O espaço ali se tornou muito menor, era como se as paredes fossem devorar vocês dois de uma vez só. Ou pelo menos se sentia assim.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 148) {
        digitarMensagemIntro("(Hiitsumo abraçou você. Você pode sentir - claramente - se despedaçando, finalmente quebrando. Desistindo.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 149) {
        digitarMensagemIntro("(Protocolo de emergência ativado com sucesso, preparando para impacto.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 150) {
        duranteEspaco.pause();   // só o texto, sem som
        duranteEspaco.loop = false;

        digitarMensagemIntro("E o prêmio de maior inventor desta edição vai para…", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 151) {
        // Tudo preto por 1 segundo
        mensagem.style.display = "none";
        const overlay = document.createElement("div");
        overlay.id = "overlayImpacto";
        overlay.style.cssText = "position:fixed;inset:0;background:#000;z-index:9999;";
        document.body.appendChild(overlay);

        HiitsumoEstado3 = 999; // estado de espera
        setTimeout(() => { HiitsumoEstado3 = 152; tickConexao4(); }, 1000);

    } else if (HiitsumoEstado3 === 152) {
        // Silêncio por uns 3 segundos
        HiitsumoEstado3 = 999;
        setTimeout(() => { HiitsumoEstado3 = 153; tickConexao4(); }, 3000);

    } else if (HiitsumoEstado3 === 153) {
        // Mesmo "blang blang blang" do começo do jogo
        const overlay = document.getElementById("overlayImpacto");
        if (overlay) overlay.remove();
        blang.play();

        HiitsumoEstado3 = 999;
        setTimeout(() => { HiitsumoEstado3 = 154; tickConexao4(); }, 2500);

    } else if (HiitsumoEstado3 === 154) {
        resolucaoErrada.play();
        resolucaoErrada.loop = true;

        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`${nomePlayer}?... Acordou?`, "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 155) {
        digitarMensagemIntro("Pensei que você tinha se machucado muito, que alívio…", "falaHiitsumoIntro", "suspiro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 156) {
        digitarMensagemIntro("Nós conseguimos aterrissar, também não me machuquei, mas…", "falaHiitsumoIntro", "angustiada");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 157) {
        digitarMensagemIntro("Ela não tem mais conserto…", "falaHiitsumoIntro", "triste");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 158) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Não é sua culpa."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"É culpa sua."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado3 = 159; tickConexao4(); };
        opcB.onclick = () => { HiitsumoEstado3 = 160; tickConexao4(); };

    } else if (HiitsumoEstado3 === 159) {
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("...", "falaHiitsumoIntro", "empatica");
        HiitsumoEstado3 = 161;

    } else if (HiitsumoEstado3 === 160) {
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("...", "falaHiitsumoIntro", "angustiada");
        HiitsumoEstado3 = 161;

    } else if (HiitsumoEstado3 === 161) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo dá as costas pra você, escondendo a expressão em seu rosto.)", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 162) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Tem uma cidade um pouco longe daqui…", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 163) {
        digitarMensagemIntro("Quem sabe não achamos algo pra máquina por lá?...", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 164) {
        digitarMensagemIntro("...", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 165) {
        digitarMensagemIntro("Por agora, esse vai ser um recomeço na nossa jornada.", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 166) {
        digitarMensagemIntro("Eu não posso falar por você, mas na minha, vai ser um recomeço.", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 167) {
        digitarMensagemIntro("Não tenho nenhum peso antigo para carregar… Ou não deveria ter nada me segurando agora.", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 168) {
        digitarMensagemIntro("Não deveria. Mas eu tenho a impressão de que estou trazendo um monte dos meus problemas nesse recomeço.", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 169) {
        digitarMensagemIntro("E eu sei que você não merece ter que lidar com eles ou ficar preso nessa situação, então, eu peço desculpas.", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 170) {
        digitarMensagemIntro("...", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 171) {
        digitarMensagemIntro(`Você consegue ver a cidade lá longe, ${nomePlayer}?`, "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 172) {
        digitarMensagemIntro("Não precisamos ir para lá agora. Nós vamos quando você quiser", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 173) {
        digitarMensagemIntro("Mas me dê um minuto. Ou um pouco mais que isso.", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 174) {
        digitarMensagemIntro("E aí vamos para aquela cidade, ou a próxima se não tiver nada lá.", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 175) {
        digitarMensagemIntro("Nós vamos para algum lugar. Sim. Mas agora…", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 176) {
        digitarMensagemIntro("O que fazer agora?", "falaHiitsumoIntro", "costas");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 177) {
        HiitsumoEstado3 = 999;

        const overlay = document.createElement("div");
        overlay.id = "overlayFinalAlt";
        overlay.style.cssText = "position:fixed;inset:0;background:#000;color:#fff;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center;font-family:'Pixelify Sans',sans-serif;font-size:28px;padding:40px;";

        const texto = document.createElement("div");
        texto.innerHTML = "Final alternativo 2:<br>Em algum lugar, em alguma hora.";
        overlay.appendChild(texto);

        const botaoRecomecar = document.createElement("button");
        botaoRecomecar.type = "button";
        botaoRecomecar.textContent = "Tentar novamente";
        botaoRecomecar.style.cssText = "font-family:'Pixelify Sans',sans-serif;font-size:24px;padding:12px 32px;background:#000;color:#fff;border:2px solid #fff;cursor:pointer;";
        botaoRecomecar.onclick = (e) => {
            e.stopPropagation();

            try { localStorage.clear(); } catch (err) { }
            try { sessionStorage.clear(); } catch (err) { }
            location.reload();
        };
        overlay.appendChild(botaoRecomecar);

        document.body.appendChild(overlay);
    } else if (HiitsumoEstado3 === 200) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";

        digitarMensagemIntro("É isso. Mamão com açúcar. Melzinho na chupeta. Fez com os pés nas costas.", "falaHiitsumoIntro", "V");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 201) {
        digitarMensagemIntro("Facinho, facinho. É pênalti sem goleiro. É um bolo. Brincadeira de criança.", "falaHiitsumoIntro", "mao");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 202) {
        digitarMensagemIntro("Easy peasy lemon squeezy. A walk in the park.", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 203) {
        duranteEspaco.pause();
        duranteEspaco.loop = false;

        digitarMensagemIntro("Eeeeeeeeeeeeeee é melhor eu parar de falar, né.", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 204) {
        digitarMensagemIntro(`Bom trabalho, essa é a quarta, quase lá, ${nomePlayer}.`, "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 205) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Você sente a máquina do tempo ficando mais pesada e começando a cair.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 206) {
        digitarMensagemIntro("(Iniciando protocolo de emergência. Ativando em 3. 2. 1.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 207) {
        digitarMensagemIntro("(A máquina começa a cair e ativa um paraquedas.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 208) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Finalmente a bonita está contribuindo com a gente…", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 209) {
        resolucaoBoa.play();
        resolucaoBoa.loop = true;

        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Vocês fazem uma aterrissagem segura e calma.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 210) {
        digitarMensagemIntro("(Ao sair da máquina do tempo, Hiitsumo alonga o corpo e suspira, pegando todo o ar que podia e soltando de uma vez, exclamando um “ah!”)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 211) {
        digitarMensagemIntro("(O ar é fresco e você sente uma leve brisa quente e confortável vindo de bem longe.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 212) {
        digitarMensagemIntro("(O sol está se pondo. Bem longe, você vê uma cidade.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 213) {
        digitarMensagemIntro("(O trabalho dos cidadãos daquela cidade já deve estar acabando. O seu também.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 214) {
        digitarMensagemIntro("(Seu corpo começa a se sentir preguiçoso, talvez pelos salgadinhos que você comeu mais cedo. Talvez pela viagem.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 215) {
        digitarMensagemIntro("(Hiitsumo, por outro lado, parece mais inquieta que antes. Se movendo de um lado pro outro mais rápido. Até mesmo dentro da máquina ela já estava estalando os dedos com frequência e coçando a cabeça.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 216) {
        document.querySelector(".engrenagens").style.opacity = "1";
        atualizarEngrenagem();

        digitarMensagemIntro("(Apesar disso, ela sorri. E sorrindo colocou a quarta engrenagem no lugar.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 217) {
        document.querySelector(".engrenagens").style.opacity = "0";

        digitarMensagemIntro("(A máquina emite um som potente e bem ordenado.)", "falaHiitsumoIntro");
        HiitsumoEstado3 += 1;

    } else if (HiitsumoEstado3 === 218) {
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Ela tá bem melhor agora? Né?", "falaHiitsumoIntro", "normal");
        HiitsumoEstado3 += 1;
        // continua em "... sabe, {nome}, essa é minha maior invenção até agora..." (estado 219)
    }
}