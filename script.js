const API_KEY = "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"; 

const buildApp = async () => {
    const input = document.getElementById('userPrompt');
    const responseBox = document.getElementById('aiResponse');
    const previewBox = document.getElementById('appPreview');
    const loader = document.getElementById('loading');

    if (!input.value) {
        alert("Por favor, escreve um comando para a IA.");
        return;
    }

    loader.style.display = "block";
    responseBox.innerText = "Conectando ao cérebro da IA...";

    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama3-8b-8192",
                messages: [
                    { 
                        role: "system", 
                        content: "Você é um desenvolvedor expert. Gere apenas código HTML/CSS puro que possa ser inserido em uma div. Não use explicações." 
                    },
                    { role: "user", content: input.value }
                ]
            })
        });

        const data = await response.json();
        
        if (data.error) {
            responseBox.innerText = "Erro da Groq: " + data.error.message;
            return;
        }

        let content = data.choices[0].message.content;
        // Limpa as tags de marcação de código que a IA coloca
        const cleanCode = content.replace(/```html|```javascript|```css|```/g, "");

        responseBox.innerText = "Código recebido!";
        previewBox.innerHTML = cleanCode;

    } catch (err) {
        responseBox.innerText = "Erro de conexão: " + err.message;
    } finally {
        loader.style.display = "none";
    }
};

// Garante que o botão seja vinculado assim que a página carregar
window.addEventListener('load', () => {
    const btn = document.getElementById('generateBtn');
    if (btn) {
        btn.onclick = buildApp;
        console.log("Sistema pronto e botão vinculado!");
    }
});
