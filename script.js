/* 
  **************************************************************************************************************************
  ** PROJETO: Cuidados com Pets                                                                                           **
  ** FICHEIRO: script.js                                                                                                  **
  ** DESCRIÇÃO: Script para interatividade e manipulação de DOM da página de cuidados com cachorros.                      **
  ** AUTOR: Pedro Zeferino da Silva                                                                                       **
  ** DATA: 28/08/2025                                                                                                     **
  **************************************************************************************************************************
*/

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. ÚNICA FONTE DE VERDADE ---
    // Array de objetos representando as raças de cachorros.
    const breeds = [
        {
            name: 'Labrador Retriever',
            characteristic: 'Amigável e leal',
            extraInfo: 'É um ótimo cão para famílias e muito amigável.'
        },
        {
            name: 'Golden Retriever',
            characteristic: 'Afetuoso e brincalhão',
            extraInfo: 'Muito sociável, ideal para crianças.'
        },
        {
            name: 'Poodle',
            characteristic: 'Inteligente e brincalhão',
            extraInfo: 'Altamente treinável e ótimo para quem tem alergia.'
        },
        {
            name: 'Bulldog Inglês',
            characteristic: 'Tranquilo e leal',
            extraInfo: 'Pequeno, mas cheio de energia e muito afetuoso.'
        },
        {
            name: 'Pastor Alemão',
            characteristic: 'Inteligente e corajoso',
            extraInfo: 'Conhecido por sua inteligência e lealdade.'
        },
        {
            name: 'Beagle',
            characteristic: 'Olfato aguçado, curioso e amigável.',
            extraInfo: 'Excelente olfato, curioso e muito brincalhão.'
        },
        {
            name: 'Boxer',
            characteristic: 'Brincalhão e protetor',
            extraInfo: 'Protetor e leal, ótimo para famílias.'
        }
    ];

    // Array de strings com dicas sobre cuidados com cachorros.
    const tips = [
        'Escove os dentes do seu cachorro 3x por semana.',
        'Evite dar chocolate — é tóxico!',
        'Água fresca sempre disponível.',
        'Faça caminhadas diárias para manter a saúde.',
        'Banhos regulares, escovação dos pelos.',
    ];

    // Array de URLs de imagens para a galeria.
    const galleryImages = [
        'https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/18d0/live/88ff5600-d979-11ef-a5c8-1da73bd59591.jpg.webp',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh30AQKP6mr3Oz3QBLJ7KPVog31LbgMdEwZQ&s',
        'https://jpimg.com.br/uploads/2024/03/10-mitos-sobre-os-caes-da-raca-golden-retriever.jpg',
    ];

    // --- 2. RENDERIZAÇÃO DINÂMICA ---

    /**
     * Renderiza a tabela de raças de cachorros no DOM.
     */
    function renderBreedTable() {
        const tableBody = document.querySelector('#racas table tbody');
        if (!tableBody) return; // Proteção caso a tabela não exista
        
        tableBody.innerHTML = ''; // Limpa a tabela estática
        const fragment = document.createDocumentFragment();

        breeds.forEach(breed => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${breed.name}</td>
                <td>${breed.characteristic}</td>
            `;
            // Adiciona um event listener para o alerta
            row.addEventListener('click', () => {
                alert(`Info extra: ${breed.extraInfo}`);
            });
            fragment.appendChild(row);
        });

        tableBody.appendChild(fragment);
    }


    // --- 3. INICIALIZAÇÃO DOS MÓDULOS ---

    /**
     * Inicializa a galeria de imagens.
     */
    function initGallery() {
        const galleryBtn = document.getElementById('btn-galeria');
        const galleryContainer = document.getElementById('imagens-galeria');

        if (!galleryBtn || !galleryContainer) return;

        galleryBtn.addEventListener('click', () => {
            galleryContainer.innerHTML = '';
            const fragment = document.createDocumentFragment();
            galleryImages.forEach((src) => {
                const img = document.createElement('img');
                img.src = src;
                img.alt = 'Foto de cachorro';
                img.classList.add('foto-cachorro');
                fragment.appendChild(img);
            });
            galleryContainer.appendChild(fragment);
        });
    }

    /**
     * Inicializa a funcionalidade de dica do dia.
     */
    function initDailyTip() {
        const tipBtn = document.getElementById('btn-dica');
        const tipText = document.getElementById('dica-texto');

        if (!tipBtn || !tipText) return;

        tipBtn.addEventListener('click', () => {
            const randomTip = tips[Math.floor(Math.random() * tips.length)];
            tipText.textContent = randomTip;
        });
    }

    /**
     * Inicializa o filtro de raças.
     */
    function initBreedFilter() {
        const filterInput = document.getElementById('campo-filtro');
        const resultList = document.getElementById('resultado-raças');

        if (!filterInput || !resultList) return;

        filterInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            resultList.innerHTML = '';

            if (searchTerm) {
                const filteredBreeds = breeds.filter(breed =>
                    breed.characteristic.toLowerCase().includes(searchTerm) ||
                    breed.name.toLowerCase().includes(searchTerm)
                );

                filteredBreeds.forEach(breed => {
                    const li = document.createElement('li');
                    li.textContent = `${breed.name} – ${breed.characteristic}`;
                    resultList.appendChild(li);
                });
            }
        });
    }

    /**
     * Inicializa o conversor de medidas.
     */
    function initConverter() {
        const convertBtn = document.getElementById('btn-converter');
        const cupsInput = document.getElementById('xicaras');
        const conversionResult = document.getElementById('resultado-conversao');

        if (!convertBtn || !cupsInput || !conversionResult) return;

        convertBtn.addEventListener('click', () => {
            const cups = parseFloat(cupsInput.value);
            if (isNaN(cups) || cups <= 0) {
                conversionResult.textContent = 'Por favor, insira um número válido.';
            } else {
                const grams = cups * 100; // Fator de conversão simples
                conversionResult.textContent = `Isso equivale a aproximadamente ${grams}g de ração.`;
            }
        });
    }


    // --- 4. EXECUÇÃO ---
    // Chama todas as funções de inicialização para configurar a página.
    renderBreedTable();
    initGallery();
    initDailyTip();
    initBreedFilter();
    initConverter();
});