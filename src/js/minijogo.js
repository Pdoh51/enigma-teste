// ── Canvas (apenas corda, gancho e partículas) ──────────────────────────────
const canvasJogo = document.getElementById('canvasJogo');
const ctx = canvasJogo.getContext('2d');

const MIN_METEOROS = 5;
let meteorosRemovidos = new Set();

let W = window.innerWidth;
let H = window.innerHeight;
canvasJogo.width = W;
canvasJogo.height = H;

window.addEventListener('resize', () => {
    if (!jogoAtivo) return;
    W = window.innerWidth;
    H = window.innerHeight;
    canvasJogo.width = W;
    canvasJogo.height = H;
    recalcularLayout();
    const novos = gerarDadosObstaculos();
    obstaculos.forEach((o, i) => {
        if (!o.vivo) return;
        const n = novos[i];
        o.r = n.r; o.bx = n.bx; o.by = n.by;
        o.ampX = n.ampX; o.ampY = n.ampY;
        o.faseX = n.faseX; o.faseY = n.faseY;
        o.velX = n.velX; o.velY = n.velY;
        o.dxVel = n.dxVel; o.dyVel = n.dyVel;
        o.limEsq = n.limEsq; o.limDir = n.limDir;
        o.limTop = n.limTop; o.limBot = n.limBot;
    });
});

// ── Referências HTML ─────────────────────────────────────────────────────────
const elPersonagem = document.getElementById('personagemJogo');
const elAlvo = document.getElementById('alvoJogo');
const elVidas = document.getElementById('vidasJogo');
const elFundo1 = document.getElementById('fundoJogo1');
const elFundo2 = document.getElementById('fundoJogo2');
const elMeteoros = Array.from(document.querySelectorAll('#obstaculosJogo .meteoro'));
const elTelaJogo = document.getElementById('telaJogo');

// ── Fundo em loop ────────────────────────────────────────────────────────────
const VEL_FUNDO = 1.5;
let offsetFundo = 0;
elFundo2.style.display = '';

function moverFundo() {
    offsetFundo -= VEL_FUNDO;
    if (offsetFundo <= -W) offsetFundo += W;
    const x = Math.floor(offsetFundo);
    elFundo1.style.transform = `translateX(${x}px)`;
    elFundo2.style.transform = `translateX(${x + W}px)`;
}

// ── Vidas ────────────────────────────────────────────────────────────────────
function renderizarVidas(qtd) {
    elVidas.innerHTML = '';
    for (let i = 0; i < 3; i++) {
        const img = document.createElement('img');
        img.src = i < qtd ? './src/img/engrenagem-verde.png' : './src/img/engrenagem-vermelha.png';
        img.alt = i < qtd ? 'vida' : 'sem vida';
        elVidas.appendChild(img);
    }
}

// ── Dimensões e zonas ────────────────────────────────────────────────────────
const TOTAL_COLUNAS = 20;
let LARG_COL, CY;
let COL_MIN, COL_MAX, COL_OBS_ESQ;
let ZONA_X1, ZONA_X2, ZONA_W;
let PERS_TAM, PERS_X, PERS_VEL;
let ALVO_TAM, ALVO_VX, AMPLITUDE_ZZ;
const VEL_ZZ = 0.035;
let GANCHO_VEL, RETRAIR_VEL;
let RAIO_P, RAIO_M, RAIO_G;

function recalcularLayout() {
    LARG_COL = W / TOTAL_COLUNAS;
    CY = H / 2;
    COL_MIN = 9;
    COL_MAX = 19;
    COL_OBS_ESQ = 5;
    ZONA_X1 = COL_OBS_ESQ * LARG_COL;
    ZONA_X2 = COL_MAX * LARG_COL;
    ZONA_W = ZONA_X2 - ZONA_X1;
    PERS_TAM = H * 0.3;
    PERS_X = W * 0.03;
    PERS_VEL = H * 0.01;
    ALVO_TAM = H * 0.1;
    ALVO_VX = W * 0.0018;
    AMPLITUDE_ZZ = H * 0.25;
    GANCHO_VEL = W * 0.011;
    RETRAIR_VEL = W * 0.019;
    RAIO_P = H * 0.05;
    RAIO_M = H * 0.08;
    RAIO_G = H * 0.11;
}
recalcularLayout();

// ── Estados ──────────────────────────────────────────────────────────────────
const ESTADO = {
    PARADO: 'parado', LANCANDO: 'lancando', RETRAINDO: 'retraindo', PEGOU: 'pegou',
};

let persY = CY - PERS_TAM / 2;
let gancho = { x: 0, y: 0 };
let estadoJogo = ESTADO.PARADO;
let pegou = false, obsCapturado = null;
let vidas = 3, teclas = {}, particulas = [], flashVermelho = 0;

renderizarVidas(vidas);

// ── Alvo ──────────────────────────────────────────────────────────────────────
function criarAlvo() {
    return { x: COL_MIN * LARG_COL, y: CY, fase: 0, vx: ALVO_VX, capturado: false };
}
let alvo = criarAlvo();

// ── Geração dos obstáculos ────────────────────────────────────────────────────
function embaralhar(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function raioDoTipo(tipo) {
    if (tipo === 'p') return RAIO_P;
    if (tipo === 'm') return RAIO_M;
    return RAIO_G;
}

function tiposPorFaixa() {
    const faixa0 = embaralhar(['p', 'm', 'g', 'p', 'm']);
    const faixa1 = embaralhar(['m', 'g', 'p', 'g', 'm']);
    const faixa2 = embaralhar(['g', 'p', 'm', 'g', 'p']);
    return [...faixa0, ...faixa1, ...faixa2];
}

function gerarDadosObstaculos() {
    const CELS_X = 5;
    const CELS_Y = 3;
    const CEL_W = ZONA_W / CELS_X;
    const CEL_H = H / CELS_Y;
    const FATOR_ZONA = 0.75;

    const tipos = tiposPorFaixa();
    const dados = [];

    for (let linha = 0; linha < CELS_Y; linha++) {
        for (let col = 0; col < CELS_X; col++) {
            const idx = linha * CELS_X + col;
            const tipo = tipos[idx];
            const r = raioDoTipo(tipo);
            const pad = r + 8;

            const celEsq = ZONA_X1 + col * CEL_W;
            const celTop = linha * CEL_H;
            const bx = celEsq + pad + Math.random() * (CEL_W - pad * 2);
            const by = celTop + pad + Math.random() * (CEL_H - pad * 2);

            const zonaW = CEL_W * FATOR_ZONA;
            const zonaH = CEL_H * FATOR_ZONA;
            const ampX = Math.max(r * 0.5, (zonaW * 0.5 - r) * (0.55 + Math.random() * 0.45));
            const ampY = Math.max(r * 0.5, (zonaH * 0.5 - r) * (0.55 + Math.random() * 0.45));

            const velBase = 0.022 + Math.random() * 0.030;
            const velX = velBase * (0.7 + Math.random() * 0.6);
            const velY = velBase * (0.7 + Math.random() * 0.6) * (Math.random() < 0.5 ? 1.3 : 0.8);

            const faseX = Math.random() * Math.PI * 2;
            const faseY = Math.random() * Math.PI * 2;

            const dxVel = (Math.random() - 0.5) * 0.25;
            const dyVel = (Math.random() - 0.5) * 0.25;

            const limEsq = Math.max(ZONA_X1 + r, celEsq - CEL_W * (FATOR_ZONA - 0.5) * 0.5);
            const limDir = Math.min(ZONA_X2 - r, celEsq + CEL_W + CEL_W * (FATOR_ZONA - 0.5) * 0.5);
            const limTop = Math.max(r, celTop - CEL_H * (FATOR_ZONA - 0.5) * 0.5);
            const limBot = Math.min(H - r, celTop + CEL_H + CEL_H * (FATOR_ZONA - 0.5) * 0.5);

            dados.push({
                idx, tipo, r,
                bx, by, x: bx, y: by,
                faseX, faseY, velX, velY,
                ampX, ampY,
                dxVel, dyVel,
                limEsq, limDir, limTop, limBot,
                vivo: true, morrendo: false, escala: 1,
            });
        }
    }
    return dados;
}

let obstaculos = gerarDadosObstaculos();

// ── Controles (ativar/desativar) e ativação do minijogo ─────────────────────
let jogoAtivo = false;       // só true quando a tela do minijogo está sendo mostrada
let controlesAtivos = true;  // true = jogador pode mexer; false = alguma caixa de fala está no comando

function definirControlesJogo(ativos) {
    controlesAtivos = ativos;
    if (!ativos) teclas = {}; // solta qualquer tecla que estivesse pressionada
}

// Chamada pela conexao4.js quando a história chega no minijogo
function iniciarMinijogo() {
    if (jogoAtivo) return;
    jogoAtivo = true;

    elTelaJogo.style.display = 'block';
    W = window.innerWidth;
    H = window.innerHeight;
    canvasJogo.width = W;
    canvasJogo.height = H;
    recalcularLayout();
    reiniciarJogo();

    mostrarFalaJogo(`${nomePlayer}, a máquina é bem resistente, mas não sei se ela suportaria o dano causado por agarrar muitos desses, toma cuidado!`); // TODO: texto da transição de entrada no minijogo
}

// Sai do minijogo de vez (chamado quando as vidas zeram) e deixa a tela no
// estilo intro, pronta pra continuar a história a partir daqui.
function encerrarMinijogo(resultado) {          
    setTimeout(() => {
        jogoAtivo = false;
        elTelaJogo.style.display = 'none';
        window.pausadoPeloJogo = false;
        definirControlesJogo(true);

        fundo.style.display = 'flex';
        introducao.style.display = 'flex';
        mensagem.style.display = 'flex';
        fundo.style.pointerEvents = 'none';
        introducao.style.pointerEvents = 'auto';
        mensagem.style.pointerEvents = 'auto';
        hiitsumoInicial.style.display = 'none';
        Hiitsumo.style.display = '';           

        faseAtual = 4;
        HiitsumoEstado2 = 0;
        HiitsumoEstado3 = (resultado === 'vitoria') ? 200 : 130;
        tickConexao4();
    }, 0);
}

// ── Entrada ───────────────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
    if (!jogoAtivo || !controlesAtivos) return;
    teclas[e.code] = true;
    if (e.code === 'Space') {
        e.preventDefault();
        if (estadoJogo === ESTADO.PARADO) {
            estadoJogo = ESTADO.LANCANDO;
            gancho.x = PERS_X + PERS_TAM;
            gancho.y = persY + PERS_TAM / 2;
            pegou = false; obsCapturado = null;
        }
    }
    if (e.code === 'ArrowUp' || e.code === 'ArrowDown') e.preventDefault();
});
document.addEventListener('keyup', e => { teclas[e.code] = false; });

// ── Reiniciar (usado ao entrar no minijogo) ──────────────────────────────────
function reiniciarJogo(novaTentativa = false) {
    if (!novaTentativa) {
        meteorosRemovidos.clear();
    } else {
        const restantes = [...Array(elMeteoros.length).keys()].filter(i => !meteorosRemovidos.has(i));
        if (restantes.length > MIN_METEOROS) {
            meteorosRemovidos.add(restantes[Math.floor(Math.random() * restantes.length)]);
        }
    }
    vidas = 3;
    renderizarVidas(vidas);
    obstaculos = gerarDadosObstaculos();
    elMeteoros.forEach((el, i) => {
        el.style.opacity = '1'; el.style.transform = '';
        if (meteorosRemovidos.has(i)) { obstaculos[i].vivo = false; el.style.display = 'none'; }
        else { el.style.display = ''; }
    });
    alvo = criarAlvo();
    elAlvo.style.display = '';
    persY = CY - PERS_TAM / 2;
    pegou = false; obsCapturado = null;
    estadoJogo = ESTADO.PARADO;
}

// ── Partículas ────────────────────────────────────────────────────────────────
function criarParticulas(x, y, cor, n = 14) {
    for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 / n) * i;
        particulas.push({
            x, y,
            vx: Math.cos(a) * (2 + Math.random() * 4),
            vy: Math.sin(a) * (2 + Math.random() * 4),
            vida: 1, cor, tam: 3 + Math.random() * 6,
        });
    }
}

// ── Lógica dos meteoros ───────────────────────────────────────────────────────
function limitarCentroBase(o) {
    const margem = o.r + 4;
    o.bx = Math.max(o.limEsq + margem, Math.min(o.limDir - margem, o.bx));
    o.by = Math.max(o.limTop + margem, Math.min(o.limBot - margem, o.by));
    if (o.bx <= o.limEsq + margem || o.bx >= o.limDir - margem) o.dxVel *= -1;
    if (o.by <= o.limTop + margem || o.by >= o.limBot - margem) o.dyVel *= -1;
}

function limitarPosicao(o) {
    o.x = Math.max(o.limEsq, Math.min(o.limDir, o.x));
    o.y = Math.max(o.limTop, Math.min(o.limBot, o.y));
}

function separarMeteoros() {
    const vivos = obstaculos.filter(o => o.vivo && !o.morrendo);
    for (let i = 0; i < vivos.length; i++) {
        for (let j = i + 1; j < vivos.length; j++) {
            const a = vivos[i], b = vivos[j];
            const dx = b.x - a.x, dy = b.y - a.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const minD = a.r + b.r + 4;
            if (dist < minD && dist > 0.1) {
                const emp = (minD - dist) / 2;
                const nx = dx / dist, ny = dy / dist;
                a.x -= nx * emp; a.y -= ny * emp;
                b.x += nx * emp; b.y += ny * emp;
                limitarPosicao(a); limitarPosicao(b);
            }
        }
    }
}

function atualizarMeteoros() {
    for (const o of obstaculos) {
        if (!o.vivo) continue;

        if (o.morrendo) {
            o.escala -= 0.07;
            const el = elMeteoros[o.idx];
            el.style.opacity = Math.max(0, o.escala);
            if (o.escala <= 0) { o.vivo = false; o.morrendo = false; el.style.display = 'none'; }
            continue;
        }

        if (o === obsCapturado) { posicionarMeteoro(o); continue; }

        o.faseX += o.velX;
        o.faseY += o.velY;

        o.bx += o.dxVel;
        o.by += o.dyVel;
        limitarCentroBase(o);

        o.x = o.bx + Math.cos(o.faseX) * o.ampX;
        o.y = o.by + Math.sin(o.faseY) * o.ampY;

        limitarPosicao(o);
        posicionarMeteoro(o);
    }
    separarMeteoros();
}

function posicionarMeteoro(o) {
    const el = elMeteoros[o.idx];
    const tam = o.r * 2;
    el.style.left = (o.x - o.r) + 'px';
    el.style.top = (o.y - o.r) + 'px';
    el.style.width = tam + 'px';
    el.style.height = tam + 'px';
}

function checarGanchoVsMeteoros() {
    if (estadoJogo !== ESTADO.LANCANDO) return;
    for (const o of obstaculos) {
        if (!o.vivo || o.morrendo) continue;
        const dx = gancho.x - o.x, dy = gancho.y - o.y;
        if (Math.sqrt(dx * dx + dy * dy) < o.r) {
            obsCapturado = o;
            criarParticulas(gancho.x, gancho.y, '#E24B4A');
            estadoJogo = ESTADO.RETRAINDO;
            break;
        }
    }
}

// ── Caixa de fala SIMPLES do minijogo (sem cabeça, sem Hiitsumo) ────────────
// Usada pra transição de entrada, acertar o alvo, e perda de vida quando
// ainda restam vidas (só a última vida usa a caixa com cabeça, mais abaixo).
const elCaixaFalaJogo = document.getElementById('caixaFalaJogo');
const elFalaJogo = document.getElementById('falaJogo');

let digitandoJogo = false;
let pulandoJogo = false;
let textoCompletoJogo = '';
let intervaloFalaJogo = null;

function mostrarFalaJogo(texto, velocidade = 35) {
    definirControlesJogo(false);
    elCaixaFalaJogo.classList.add('visivel');
    elFalaJogo.textContent = '';
    textoCompletoJogo = texto;
    digitandoJogo = true;
    pulandoJogo = false;

    if (intervaloFalaJogo) clearInterval(intervaloFalaJogo);
    let i = 0;
    intervaloFalaJogo = setInterval(() => {
        if (pulandoJogo) {
            elFalaJogo.textContent = textoCompletoJogo;
            pulandoJogo = false;
            pararFalaJogo();
            return;
        }
        if (i < texto.length) { elFalaJogo.textContent += texto.charAt(i++); }
        else { pararFalaJogo(); }
    }, velocidade);
}

function pararFalaJogo() {
    if (intervaloFalaJogo) clearInterval(intervaloFalaJogo);
    intervaloFalaJogo = null;
    digitandoJogo = false;
}

function esconderFalaJogo() {
    elCaixaFalaJogo.classList.remove('visivel');
    definirControlesJogo(true);
}

document.addEventListener('click', () => {
    if (!jogoAtivo) return;
    if (!elCaixaFalaJogo.classList.contains('visivel')) return;
    if (digitandoJogo) { pulandoJogo = true; return; }
    esconderFalaJogo();
});

// ── Caixa de fala COM CABEÇA do minijogo (reaproveita a tela de intro) ──────
// Usada só quando as vidas zeram — suporta cabeça e os estados/moods da
// Hiitsumo, e a saída dela já troca pra tela de intro (fim do minijogo).
let dialogoJogoAberto = false;
let aoFecharDialogoJogo = null;

function mostrarDialogoJogo(texto, estado, aoFechar) {
    definirControlesJogo(false);
    dialogoJogoAberto = true;
    window.pausadoPeloJogo = true; // avisa o index.js pra não rotear cliques enquanto isso estiver aberto
    aoFecharDialogoJogo = aoFechar || null;

    fundo.style.display = "flex";
    introducao.style.display = "flex";
    mensagem.style.display = "flex";
    fundo.style.zIndex = "60";        // acima do #telaJogo (z-index 50)
    introducao.style.zIndex = "60";
    fundo.style.pointerEvents = "none";
    introducao.style.pointerEvents = "auto";
    mensagem.style.pointerEvents = "auto";

    digitarMensagemIntro(texto, "falaHiitsumoIntro", estado);
}

document.addEventListener('click', () => {
    if (!dialogoJogoAberto) return;
    if (digitando) return; // esse clique só pulou a digitação (cuidado pelo index.js/functions.js)

    fundo.style.display = "none";
    introducao.style.display = "none";
    mensagem.style.display = "none";
    fundo.style.zIndex = "";
    introducao.style.zIndex = "";

    dialogoJogoAberto = false;
    window.pausadoPeloJogo = false;
    definirControlesJogo(true);

    const cb = aoFecharDialogoJogo;
    aoFecharDialogoJogo = null;
    if (cb) cb();
});

// ── Atualização por frame ─────────────────────────────────────────────────────
function atualizar() {
    if (!jogoAtivo) return;

    moverFundo();

    if (teclas['ArrowUp']) persY = Math.max(0, persY - PERS_VEL);
    if (teclas['ArrowDown']) persY = Math.min(H - PERS_TAM, persY + PERS_VEL);

    elPersonagem.style.left = PERS_X + 'px';
    elPersonagem.style.top = persY + 'px';
    elPersonagem.style.width = PERS_TAM + 'px';
    elPersonagem.style.height = PERS_TAM + 'px';

    atualizarMeteoros();
    if (flashVermelho > 0) flashVermelho--;

    if (!alvo.capturado) {
        alvo.fase += VEL_ZZ;
        alvo.x += alvo.vx;
        alvo.y = CY + Math.sin(alvo.fase) * AMPLITUDE_ZZ;
        const col = Math.floor(alvo.x / LARG_COL);
        if (alvo.vx > 0 && col >= COL_MAX) { alvo.x = COL_MAX * LARG_COL; alvo.vx = -ALVO_VX; }
        if (alvo.vx < 0 && col <= COL_MIN) { alvo.x = COL_MIN * LARG_COL; alvo.vx = ALVO_VX; }
    }

    elAlvo.style.left = (alvo.x - ALVO_TAM / 2) + 'px';
    elAlvo.style.top = (alvo.y - ALVO_TAM / 2) + 'px';
    elAlvo.style.width = ALVO_TAM + 'px';
    elAlvo.style.height = ALVO_TAM + 'px';
    elAlvo.style.display = (estadoJogo === ESTADO.PEGOU && pegou) ? 'none' : '';

    if (estadoJogo === ESTADO.LANCANDO) {
        gancho.x += GANCHO_VEL;
        checarGanchoVsMeteoros();
        if (estadoJogo === ESTADO.LANCANDO && !pegou) {
            const dx = gancho.x - alvo.x, dy = gancho.y - alvo.y;
            if (!alvo.capturado && Math.sqrt(dx * dx + dy * dy) < ALVO_TAM / 2) {
                pegou = true; alvo.capturado = true;
                criarParticulas(gancho.x, gancho.y, '#EF9F27');
                estadoJogo = ESTADO.RETRAINDO;
            }
        }
        if (gancho.x > W - 10) estadoJogo = ESTADO.RETRAINDO;
    }

    if (estadoJogo === ESTADO.RETRAINDO) {
        gancho.x -= RETRAIR_VEL;
        if (obsCapturado) { obsCapturado.x = gancho.x; obsCapturado.y = gancho.y; }
        if (pegou) { alvo.x = gancho.x; alvo.y = gancho.y; }

        if (gancho.x <= PERS_X + PERS_TAM) {
            gancho.x = PERS_X + PERS_TAM;
            gancho.y = persY + PERS_TAM / 2;

            if (pegou) {
                estadoJogo = ESTADO.PEGOU;
                criarParticulas(PERS_X + PERS_TAM, persY + PERS_TAM / 2, '#5DCAA5');
                definirControlesJogo(false);
                setTimeout(() => encerrarMinijogo('vitoria'), 700);

            } else if (obsCapturado) {
                vidas--;
                renderizarVidas(Math.max(0, vidas));
                flashVermelho = 45;
                criarParticulas(PERS_X + PERS_TAM, persY + PERS_TAM / 2, '#E24B4A', 20);
                obsCapturado.morrendo = true;
                obsCapturado.escala = 1;
                obsCapturado = null;

                if (vidas <= 0) {
                    mostrarFimDeJogo();
                } else if (vidas == 2) {
                    mostrarFalaJogo(`${nomePlayer}, você ainda poderia ser pior, acredite. Duas chances ainda.`);
                    setTimeout(() => { estadoJogo = ESTADO.PARADO; }, 300);
                } else if (vidas == 1) {
                    mostrarFalaJogo(`${nomePlayer}...`);
                    setTimeout(() => { estadoJogo = ESTADO.PARADO; }, 300);
                }
            } else {
                estadoJogo = ESTADO.PARADO;
            }
        }
    }

    const elFimDeJogo = document.getElementById('fimDeJogo');

    function mostrarFimDeJogo() {
        definirControlesJogo(false);            // sem controlar enquanto os botões estão na tela
        elFimDeJogo.classList.add('visivel');
    }

    document.getElementById('btnTentarDeNovo').addEventListener('click', () => {
        elFimDeJogo.classList.remove('visivel');
        reiniciarJogo(true);                    // tira 1 meteoro e volta direto ao jogo, sem repetir as falas
        definirControlesJogo(true);
    });

    document.getElementById('btnAceitarDestino').addEventListener('click', () => {
        elFimDeJogo.classList.remove('visivel');
        encerrarMinijogo('derrota');
    });

    if (estadoJogo !== ESTADO.LANCANDO && estadoJogo !== ESTADO.RETRAINDO) {
        gancho.x = PERS_X + PERS_TAM;
        gancho.y = persY + PERS_TAM / 2;
    }

    particulas = particulas.filter(p => p.vida > 0);
    for (const p of particulas) {
        p.x += p.vx; p.y += p.vy;
        p.vy += 0.12; p.vida -= 0.038; p.tam *= 0.97;
    }
}

// ── Desenho (corda, gancho, partículas) ───────────────────────────────────────
function desenharCordaGancho() {
    if (estadoJogo !== ESTADO.LANCANDO && estadoJogo !== ESTADO.RETRAINDO) return;
    const ox = PERS_X + PERS_TAM;
    const oy = persY + PERS_TAM / 2;

    ctx.strokeStyle = 'rgba(200,195,175,0.85)';
    ctx.lineWidth = Math.max(1.5, H * 0.004);
    ctx.setLineDash([Math.round(H * 0.014), Math.round(H * 0.008)]);
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(gancho.x, gancho.y); ctx.stroke();
    ctx.setLineDash([]);

    const rg = Math.round(H * 0.02);
    ctx.fillStyle = '#D3D1C7'; ctx.strokeStyle = '#5F5E5A';
    ctx.lineWidth = Math.max(1, H * 0.003);
    ctx.beginPath(); ctx.arc(gancho.x, gancho.y, rg, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.arc(gancho.x + rg * 0.7, gancho.y + rg * 0.7, rg * 0.55, Math.PI * 0.4, Math.PI * 1.6);
    ctx.strokeStyle = '#888780'; ctx.lineWidth = Math.max(2, H * 0.005); ctx.stroke();
}

function desenharParticulas() {
    for (const p of particulas) {
        ctx.globalAlpha = p.vida; ctx.fillStyle = p.cor;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.tam, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
}

function desenharFlash() {
    if (flashVermelho > 0) {
        ctx.fillStyle = `rgba(226,74,74,${0.2 * (flashVermelho / 45)})`;
        ctx.fillRect(0, 0, W, H);
    }
}

function desenhar() {
    if (!jogoAtivo) return;
    ctx.clearRect(0, 0, W, H);
    desenharCordaGancho();
    desenharParticulas();
    desenharFlash();
}

// ── Loop ──────────────────────────────────────────────────────────────────────
function loop() { atualizar(); desenhar(); requestAnimationFrame(loop); }
loop();