// Dados dos carros e mecânica
const carrosData = [
    {
        marca: "Volkswagen",
        modelo: "Gol 1.0 8v (G5)",
        ano: "2009-2012",
        defeitoComum: "Problemas recorrentes no trambulador do câmbio e vazamento na tampa de válvulas.",
        solucao: "Troca do kit de reparo do trambulador e substituição da junta da tampa com torque adequado.",
        observacao: "Requer atenção constante no nível do sistema de arrefecimento (falha na válvula termostática)."
    },
    {
        marca: "Chevrolet",
        modelo: "Onix 1.0 (Família SPE/4)",
        ano: "2013-2019",
        defeitoComum: "Estalos na suspensão dianteira e desgaste prematuro da correia dentada.",
        solucao: "Substituição das bieletas e verificação/troca do kit de correia dentada (revisão a cada 40 mil km).",
        observacao: "Sistema elétrico confiável, mas exige manutenção preventiva rigorosa no motor."
    },
    {
        marca: "Fiat",
        modelo: "Palio Fire 1.0",
        ano: "2001-2016",
        defeitoComum: "Vazamento de óleo no retentor do volante e falhas no corpo de borboleta (TBI).",
        solucao: "Troca do retentor traseiro do virabrequim e limpeza/reapredizado do corpo de borboleta.",
        observacao: "Motor extremamente robusto, manutenção barata e acessível."
    },
    {
        marca: "Honda",
        modelo: "Civic 1.8 16v (G8)",
        ano: "2006-2011",
        defeitoComum: "Ruído na partida a frio (VTC) e desgaste irregular nos coxins do motor.",
        solucao: "Troca da polia VTC e substituição dos coxins hidráulicos por peças originais.",
        observacao: "Veículo de alta durabilidade, mas a suspensão traseira tende a arriar com carga máxima."
    },
    {
        marca: "Ford",
        modelo: "Ka 1.0 3 Cilindros",
        ano: "2014-2021",
        defeitoComum: "Desgaste e quebra da correia dentada banhada a óleo (sistema lubrificado).",
        solucao: "Substituição rigorosa da correia dentada e bomba de óleo nos prazos estipulados de fábrica [Ford Ka Dragón 3 Cilindro: Puesta a Punto y Reparaciones](https://www.tiktok.com/@taller.apache/video/7541521665469992248).",
        observacao: "O entupimento do pescador de óleo é comum devido aos resíduos da correia."
    }
];

const catalogContainer = document.getElementById('carCatalog');
const searchInput = document.getElementById('searchInput');

// Função para renderizar os cards
function renderCards(dados) {
    catalogContainer.innerHTML = '';
    
    dados.forEach(carro => {
        const card = document.createElement('div');
        card.classList.add('card');
        
        card.innerHTML = `
            <h2>${carro.modelo}</h2>
            <h4>${carro.marca} | ${carro.ano}</h4>
            <p><strong>Problema Frequente:</strong> ${carro.defeitoComum}</p>
            <div class="mecanica">
                <p><strong>Diagnóstico/Solução:</strong> ${carro.solucao}</p>
                <br>
                <p><em>Dica de Oficina:</em> ${carro.observacao}</p>
            </div>
        `;
        
        catalogContainer.appendChild(card);
    });
}

// Função de busca
searchInput.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    
    const carrosFiltrados = carrosData.filter(carro => 
        carro.marca.toLowerCase().includes(termo) ||
        carro.modelo.toLowerCase().includes(termo) ||
        carro.defeitoComum.toLowerCase().includes(termo) ||
        carro.solucao.toLowerCase().includes(termo)
    );
    
    renderCards(carrosFiltrados);
});

// Renderizar todos os carros ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    renderCards(carrosData);
});
