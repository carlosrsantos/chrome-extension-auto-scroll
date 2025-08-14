// Função para injetar o script de conteúdo e depois enviar o comando
async function sendScrollCommand(speed = null) {
    // 1. Pega a aba ativa atualmente
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // 2. Garante que o script content.js está injetado na aba
    await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
    });

    // 3. Agora envia a mensagem com o comando de scroll
    const command = speed ? { action: 'start', speed: speed } : { action: 'stop' };
    chrome.tabs.sendMessage(tab.id, command);
}

// Adiciona os "ouvintes" de eventos aos botões
document.getElementById('speed0.5x').addEventListener('click', () => sendScrollCommand(0.5));
document.getElementById('speed1x').addEventListener('click', () => sendScrollCommand(1));
document.getElementById('speed1.5x').addEventListener('click', () => sendScrollCommand(1.5));
document.getElementById('speed2x').addEventListener('click', () => sendScrollCommand(2));
document.getElementById('stop').addEventListener('click', () => sendScrollCommand());