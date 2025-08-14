// Variável global para o intervalo da rolagem
let scrollInterval = null;

// Garante que o "ouvinte" de mensagens seja registrado apenas uma vez
if (!window.hasScrollerListener) {
  chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'start') {
      startScrolling(request.speed);
    } else if (request.action === 'stop') {
      stopScrolling();
    }
    // Retornar true é importante para operações assíncronas
    return true;
  });
  window.hasScrollerListener = true;
}

// Função para iniciar a rolagem
function startScrolling(speedMultiplier) {
  // Garante que qualquer rolagem anterior seja parada
  stopScrolling(); 

  const scrollAmount = 1; // Pixels a rolar por vez
  const baseInterval = 20; // Intervalo base em ms para velocidade 1x

  const interval = baseInterval / speedMultiplier;

  scrollInterval = setInterval(() => {
    window.scrollBy(0, scrollAmount);
  }, interval);
}

// Função para parar a rolagem
function stopScrolling() {
  if (scrollInterval) {
    clearInterval(scrollInterval);
    scrollInterval = null;
  }
}