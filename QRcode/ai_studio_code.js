const input = document.getElementById('qr-input');
const btn = document.getElementById('generate-btn');
const container = document.getElementById('qrcode');
const downloadBtn = document.getElementById('download-btn');

// Inicializa a variável do QR Code
let qrcode = null;

btn.addEventListener('click', () => {
    const text = input.value.trim();

    if (text === "") {
        alert("Por favor, insira um texto ou URL!");
        return;
    }

    // Limpa o QR Code anterior se existir
    container.innerHTML = "";
    
    // Gera o novo QR Code
    qrcode = new QRCode(container, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Mostra o botão de download após um pequeno delay para a imagem carregar
    setTimeout(() => {
        const img = container.querySelector('img');
        if (img) {
            downloadBtn.style.display = "block";
        }
    }, 100);
});

// Função para baixar o QR Code gerado
downloadBtn.addEventListener('click', () => {
    const img = container.querySelector('img');
    const canvas = container.querySelector('canvas');
    
    // Tenta pegar a imagem do canvas (mais confiável) ou da tag img
    const imageSrc = canvas ? canvas.toDataURL("image/png") : img.src;
    
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = 'qrcode.png';
    link.click();
});

// Permite gerar ao apertar "Enter"
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btn.click();
    }
});