const formulario = document.getElementById('form-contato');
const botao = document.getElementById('botao-enviar');
const statusFormulario = document.getElementById('status-formulario');

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    if (botao.disabled) return;
    botao.disabled = true;
    botao.textContent = 'Aguarde...';
    statusFormulario.textContent = 'Simulando envio...';

    setTimeout(function () {
        formulario.reset();
        statusFormulario.textContent = 'Simulação concluída! Nenhuma mensagem real foi enviada.';
        botao.disabled = false;
        botao.textContent = 'Enviar';
    }, 2000);
});

async function buscarClientes() {
    const status = document.getElementById('status-clientes');
    const lista = document.getElementById('lista-clientes');
    status.textContent = 'Buscando clientes...';
    lista.replaceChildren();
    try {
        const resposta = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!resposta.ok) throw new Error('Falha na API');
        const usuarios = await resposta.json();
        usuarios.slice(0, 4).forEach(function (usuario) {
            const item = document.createElement('li');
            item.textContent = usuario.name;
            lista.appendChild(item);
        });
        status.textContent = 'Clientes demonstrativos carregados.';
    } catch (erro) {
        status.textContent = 'Não foi possível buscar os clientes. Verifique sua conexão e tente atualizar a página.';
    }
}

buscarClientes();
