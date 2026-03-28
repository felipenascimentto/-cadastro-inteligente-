const nome = document.getElementById('nome');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const form = document.getElementById('cadastroForm');

const barra = document.getElementById('forcaBar');
const textoForca = document.getElementById('forcaTexto');
const reqTam = document.getElementById('reqTamanho');
const reqMai = document.getElementById('reqMaiuscula');
const reqNum = document.getElementById('reqNumero');
const reqEsp = document.getElementById('reqEspecial');

nome.addEventListener('blur', () => validarCampo(nome, validarNome));
email.addEventListener('blur', () => validarCampo(email, validarEmail));

senha.addEventListener('input', () => {
    validarCampo(senha, validarSenha);
    verificarForca();
});
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nomeOk = validarCampo(nome, validarNome);
    const emailOk = validarCampo(email, validarEmail);
    const senhaOk = validarCampo(senha, validarSenha);
    if (nomeOk && emailOk && senhaOk) {
        console.log("Dados prontos para o banco:", {
            nome: nome.value,
            email: email.value,
            senha: senha.value
        });
        alert('✅ Cadastro realizado!');
        form.reset();
        [nome, email, senha].forEach(el => el.classList.remove('success'));
        
        barra.className = 'forca-bar';
        textoForca.innerHTML = 'Digite uma senha';
        reqTam.classList.remove('atendido');
        reqMai.classList.remove('atendido');
        reqNum.classList.remove('atendido');
        reqEsp.classList.remove('atendido');
    } else {
        alert('⚠️ Por favor, preencha os campos corretamente.');
    }
});
function validarCampo(input, funcaoValidadora) {
    const msgErro = document.getElementById(input.id + '-error');
    const resultado = funcaoValidadora(input.value);
    if (!resultado.valido) {
        input.classList.add('error');
        input.classList.remove('success');
        msgErro.textContent = resultado.mensagem;
        return false;
    } else {
        input.classList.remove('error');
        input.classList.add('success');
        msgErro.textContent = '';
        return true;
    }
}
function validarNome(valor) {
    if (!valor.trim()) return { valido: false, mensagem: '⚠️ Nome é obrigatório' };
    if (valor.length < 3) return { valido: false, mensagem: '⚠️ Mínimo 3 caracteres' };
    return { valido: true };
}
function validarEmail(valor) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!valor) return { valido: false, mensagem: '⚠️ E-mail obrigatório' };
    if (!regex.test(valor)) return { valido: false, mensagem: '⚠️ Formato inválido' };
    return { valido: true };
}
function validarSenha(valor) {
    if (valor.length < 8) return { valido: false, mensagem: '⚠️ Mínimo 8 caracteres' };
    if (!/[A-Z]/.test(valor)) return { valido: false, mensagem: '⚠️ Precisa de 1 letra maiúscula' };
    if (!/[0-9]/.test(valor)) return { valido: false, mensagem: '⚠️ Precisa de 1 número' };
    if (!/[!@#$%&*]/.test(valor)) return { valido: false, mensagem: '⚠️ Precisa de 1 caractere especial (!@#$%&*)' };
    return { valido: true };
}

function verificarForca() {
    const s = senha.value; // valor da senha
    if (s === '') {
        barra.className = 'forca-bar';
        textoForca.innerHTML = 'Digite uma senha';
        return;
    }
    let pontos = 0;
    if (s.length >= 8) {
        pontos++;
        reqTam.classList.add('atendido');
    } else {
        reqTam.classList.remove('atendido');
    }
    
    if (/[A-Z]/.test(s)) {
        pontos++;
        reqMai.classList.add('atendido');
    } else {
        reqMai.classList.remove('atendido');
    }
    
    if (/[0-9]/.test(s)) {
        pontos++;
        reqNum.classList.add('atendido');
    } else {
        reqNum.classList.remove('atendido');
    }
    
    if (/[!@#$%&*]/.test(s)) {
        pontos++;
        reqEsp.classList.add('atendido');
    } else {
        reqEsp.classList.remove('atendido');
    }
    
    if (pontos === 0 || pontos === 1) {
        barra.className = 'forca-bar forca-fraca';
        textoForca.innerHTML = '🔴 Senha Fraca';
    } else if (pontos === 2) {
        barra.className = 'forca-bar forca-razoavel';
        textoForca.innerHTML = '🟠 Senha Razoável';
    } else if (pontos === 3) {
        barra.className = 'forca-bar forca-boa';
        textoForca.innerHTML = '🟡 Senha Boa';
    } else {
        barra.className = 'forca-bar forca-forte';
        textoForca.innerHTML = '🟢 Senha Forte!';
    }
}