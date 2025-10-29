// ===================================================================================
// --- ÁREA DE DADOS ---
// ===================================================================================
const fitoterapiacosDB = [
    { "nomePopular": "Passiflora", "indicacoes": ["ansiedade", "insonia", "calmante"], "prescricaoPadrao": {"forma": "Extrato Seco", "dosagem": "500 mg", "posologia": "Tomar 1 (uma) dose à noite.", "quantidade": "30 doses"}},
    { "nomePopular": "Valeriana", "indicacoes": ["insonia", "ansiedade"], "prescricaoPadrao": {"forma": "Extrato Seco", "dosagem": "400 mg", "posologia": "Tomar 1 (uma) dose antes de deitar.", "quantidade": "30 doses"}},
    { "nomePopular": "Melissa", "indicacoes": ["ansiedade", "insonia", "calmante", "digestivo"], "prescricaoPadrao": {"forma": "Extrato Seco", "dosagem": "300 mg", "posologia": "Tomar 1 (uma) dose, 2x ao dia.", "quantidade": "60 doses"}},
    { "nomePopular": "Tanaceto", "indicacoes": ["enxaqueca", "migranea", "cefaleia"], "prescricaoPadrao": {"forma": "Pó (cápsulas)", "dosagem": "100 mg", "posologia": "Tomar 1 (uma) dose ao dia.", "quantidade": "30 doses"}},
    { "nomePopular": "Alho", "indicacoes": ["hipertensao", "colesterol"], "prescricaoPadrao": {"forma": "Extrato Seco Envelhecido", "dosagem": "600 mg", "posologia": "Tomar 1 (uma) dose, 2x ao dia.", "quantidade": "60 doses"}},
    { "nomePopular": "Hibiscus", "indicacoes": ["hipertensao", "diurético"], "prescricaoPadrao": {"forma": "Extrato Seco", "dosagem": "250 mg", "posologia": "Tomar 1 (uma) dose pela manhã.", "quantidade": "30 doses"}},
    { "nomePopular": "Berberina", "indicacoes": ["diabetes", "glicemia", "colesterol"], "prescricaoPadrao": {"forma": "Berberina HCl", "dosagem": "500 mg", "posologia": "Tomar 1 (uma) dose antes do almoço e jantar.", "quantidade": "60 doses"}},
    { "nomePopular": "Gymnema", "indicacoes": ["diabetes", "glicemia", "compulsão por doce"], "prescricaoPadrao": {"forma": "Extrato Seco", "dosagem": "400 mg", "posologia": "Tomar 1 (uma) dose, 2x ao dia.", "quantidade": "60 doses"}},
    { "nomePopular": "Chá Verde", "indicacoes": ["emagrecimento", "termogênico"], "prescricaoPadrao": {"forma": "Extrato Seco (50% EGCG)", "dosagem": "250 mg", "posologia": "Tomar 1 (uma) dose as 10h e 16h.", "quantidade": "60 doses"}},
    { "nomePopular": "Garcinia", "indicacoes": ["emagrecimento", "controle de apetite"], "prescricaoPadrao": {"forma": "Extrato Seco (60% HCA)", "dosagem": "500 mg", "posologia": "Tomar 1 (uma) dose, 2x ao dia, antes das refeições.", "quantidade": "60 doses"}}
];
const brStates = [ 'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO' ];

// ===================================================================================
// --- LÓGICA DA APLICAÇÃO ---
// ===================================================================================
document.addEventListener('DOMContentLoaded', function () {
    const steps = document.querySelectorAll('.form-step');
    let currentStep = 0;
    const stateSelect = document.getElementById('prof-state');
    brStates.forEach(state => { stateSelect.innerHTML += `<option value="${state}">${state}</option>`; });
    const errorMessage = document.getElementById('error-message');

    function showStep(stepIndex) {
        steps.forEach((step, index) => step.classList.toggle('active', index === stepIndex));
        document.getElementById('prevButton').style.display = stepIndex === 0 ? 'none' : 'inline-block';
        document.getElementById('nextButton').textContent = stepIndex === steps.length - 1 ? 'Gerar Receita →' : 'Próximo →';
    }

    function generateQuiz() {
        errorMessage.textContent = '';
        const keyword = document.getElementById('objective').value.toLowerCase().trim();
        if (!keyword) { alert("Por favor, digite um objetivo terapêutico."); return false; }
        document.getElementById('quiz-title').textContent = `Sugestões para "${keyword}":`;
        const container = document.getElementById('quiz-results-container');
        container.innerHTML = '';
        const results = fitoterapiacosDB.filter(item => item.indicacoes.some(ind => ind.includes(keyword)));
        if (results.length > 0) {
            results.forEach((item, index) => {
                const p = item.prescricaoPadrao;
                container.innerHTML += `<div class="quiz-item" data-id="item-${index}"><div class="quiz-item-header"><input type="checkbox" class="ativo-checkbox"><label>${item.nomePopular}</label></div><div class="quiz-item-body"><div class="form-group"><label>Forma Farmacêutica</label><input type="text" class="ativo-forma" value="${p.forma}"></div><div class="form-group"><label>Dosagem</label><input type="text" class="ativo-dosagem" value="${p.dosagem}"></div><div class="form-group"><label>Posologia (Modo de Usar)</label><input type="text" class="ativo-posologia" value="${p.posologia}"></div><div class="form-group"><label>Quantidade</label><input type="text" class="ativo-quantidade" value="${p.quantidade}"></div></div></div>`;
            });
        }
        container.innerHTML += `<div class="quiz-item free-form" data-id="item-livre"><div class="quiz-item-header"><input type="checkbox" class="ativo-checkbox"><input type="text" class="ativo-nome-livre" placeholder="Digite o nome do Ativo aqui..."></div><div class="quiz-item-body"><div class="form-group"><label>Forma Farmacêutica</label><input type="text" class="ativo-forma" value=""></div><div class="form-group"><label>Dosagem</label><input type="text" class="ativo-dosagem" value=""></div><div class="form-group"><label>Posologia (Modo de Usar)</label><input type="text" class="ativo-posologia" value=""></div><div class="form-group"><label>Quantidade</label><input type="text" class="ativo-quantidade" value=""></div></div></div>`;
        return true;
    }

    function generatePrescription() {
        errorMessage.textContent = '';
        // Coleta de TODOS os dados
        const professional = {
            nome: document.getElementById('prof-name').value,
            registro: `${document.getElementById('prof-council-type').value}-${document.getElementById('prof-state').value} ${document.getElementById('prof-reg-number').value}`,
            email: document.getElementById('prof-email').value,
            tel: document.getElementById('prof-phone').value,
            endereco: `${document.getElementById('prof-street').value}, ${document.getElementById('prof-number').value} ${document.getElementById('prof-complement').value||''} - ${document.getElementById('prof-neighborhood').value}, ${document.getElementById('prof-city').value} - CEP: ${document.getElementById('prof-cep').value}`.replace(/,  - ,  - CEP: /g, '')
        };
        const patient = {
            nome: document.getElementById('patient-name').value,
            nasc: document.getElementById('patient-dob').value,
            sexo: document.getElementById('patient-sex').value,
            email: document.getElementById('patient-email').value,
            cpf: document.getElementById('patient-cpf').value,
            endereco: `${document.getElementById('patient-street').value}, ${document.getElementById('patient-number').value} ${document.getElementById('patient-complement').value||''} - ${document.getElementById('patient-neighborhood').value}, ${document.getElementById('patient-city').value} - CEP: ${document.getElementById('patient-cep').value}`.replace(/,  - ,  - CEP: /g, '')
        };
        const viaAdmin = document.getElementById('via-administracao').value;
        const prescriptionItems = [];
        document.querySelectorAll('.quiz-item').forEach(item => {
            if (item.querySelector('.ativo-checkbox').checked) {
                let nomeAtivo = item.querySelector('label') ? item.querySelector('label').textContent : item.querySelector('.ativo-nome-livre').value;
                if (!nomeAtivo) return;
                prescriptionItems.push({ nome: nomeAtivo, forma: item.querySelector('.ativo-forma').value, dosagem: item.querySelector('.ativo-dosagem').value, posologia: item.querySelector('.ativo-posologia').value, quantidade: item.querySelector('.ativo-quantidade').value });
            }
        });

        if (prescriptionItems.length === 0) {
            errorMessage.textContent = "ERRO: Nenhum item foi selecionado.";
            return;
        }

        const today = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
        const prescriptionHTML = `
            <html><head><title>Receituário Eletrônico - Phytomed</title>
            <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Dancing+Script:wght@700&display=swap" rel="stylesheet">
            <style>
                body { font-family: 'Roboto', sans-serif; font-size: 11pt; background-color: #f0f0f0; margin: 0; padding: 0; }
                .page { width: 210mm; min-height: 297mm; padding: 25mm; margin: 10mm auto; background: white; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
                .header { display: flex; align-items: center; justify-content: center; text-align: center; border-bottom: 2px solid #2E7D32; padding-bottom: 15px; margin-bottom: 15mm; }
                .header svg { width: 40px; height: 40px; fill: #2E7D32; }
                .header h1 { font-family: 'Dancing Script', cursive; font-size: 32pt; margin: 0 15px; color: #333; }
                .info-grid { display: flex; justify-content: space-between; gap: 10mm; font-size: 11pt; margin-bottom: 10mm; } /* Fonte aumentada */
                .info-section { border: 1px solid #eee; padding: 10px; width: 100%; border-radius: 4px; }
                .info-section strong { color: #2E7D32; text-transform: uppercase; font-size: 0.9em;}
                .info-section p { margin: 0 0 8px 0; } /* Espaçamento aumentado */
                .prescription-body h2 { font-family: 'Roboto', sans-serif; font-weight: 700; text-transform: uppercase; font-size: 14pt; margin-top: 15mm; color: #333; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-bottom: 5mm; }
                .via-admin { text-align: center; font-weight: bold; font-size: 13pt; margin-bottom: 8mm; }
                .prescription-list { list-style-type: decimal; list-style-position: inside; padding-left: 0; }
                .prescription-list li { border-bottom: 1px dashed #ccc; padding-bottom: 15px; margin-bottom: 15px; }
                .prescription-list li strong { font-size: 13pt; color: #000; }
                .item-details { padding-left: 25px; margin-top: 5px; font-size: 11pt; color: #555; }
                .item-details p { margin: 4px 0; }
                .date { text-align: right; margin-top: 20mm; font-size: 11pt; }
                .signature-section { margin-top: 25mm; text-align: center; }
                .signature-line { border-top: 1px solid #333; width: 300px; margin: 0 auto; }
                .signature-section p { margin-top: 5px; font-size: 10pt; }
                .footer { text-align: center; font-size: 9pt; color: #777; margin-top: 20mm; border-top: 1px solid #2E7D32; padding-top: 10px; }
                .print-button { position: fixed; top: 15px; right: 15px; padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; font-family: 'Roboto', sans-serif; }
                @media print { .print-button { display: none; } }
            </style></head><body>
                <div class="page">
                    <div class="header">
                        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M410.1 27.5C369.3 9.4 316.3 0 256 0S142.7 9.4 101.9 27.5c-4.6 2-7.9 6.2-7.9 11.1V128c0 8.8 7.2 16 16 16s16-7.2 16-16V64.3c30.2-13 63.3-20.3 98.1-20.3s67.9 7.3 98.1 20.3V128c0 8.8 7.2 16 16 16s16-7.2 16-16V38.6c0-4.9-3.3-9.1-7.9-11.1zM128 320c0-53 43-96 96-96s96 43 96 96c0 14.8-3.4 28.9-9.5 41.6c-4.1 8.5-1.2 18.8 6.9 24.3l1.2 1.2c8.5 4.1 18.8 1.2 24.3-6.9C445.1 357.1 448 338.8 448 320c0-106-86-192-192-192S64 214 64 320c0 18.8 3 37.1 8.5 54.3c5.5 8.1 15.8 11 24.3 6.9l1.2-1.2c8.1-5.5 11-15.8 6.9-24.3C99.4 348.9 96 334.8 96 320zm160 0c0-26.5-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48s48-21.5 48-48zm-23.4 96.6c-5.5 8.1-15.8 11-24.3 6.9l-1.2-1.2c-8.1-5.5-11-15.8-6.9-24.3c15.2-31.5 43.5-52.9 76.9-56.1c8.5-.8 15.9 5.6 15.9 14.2v4.8c0 8-5.8 14.8-13.8 15.8c-23.8 3-45.2 16.7-57.8 35.7z"/></svg>
                        <h1>Receituário Eletrônico</h1>
                    </div>
                    <div class="info-grid">
                        <div class="info-section">
                            <p><strong>PACIENTE</strong></p>
                            <p>Nome: ${patient.nome || ''}</p>
                            <p>CPF: ${patient.cpf || ''}</p>
                            <p>Email: ${patient.email || ''}</p>
                            <p>Nascimento: ${patient.nasc ? new Date(patient.nasc).toLocaleDateString('pt-BR', {timeZone: 'UTC'}) : ''}</p>
                            <p>Sexo: ${patient.sexo || ''}</p>
                            <p>Endereço: ${patient.endereco || ''}</p>
                        </div>
                        <div class="info-section">
                            <p><strong>PRESCRITOR</strong></p>
                            <p>Nome: ${professional.nome || ''}</p>
                            <p>Registro: ${professional.registro || ''}</p>
                            <p>Email: ${professional.email || ''}</p>
                            <p>Telefone: ${professional.tel || ''}</p>
                            <p>Endereço: ${professional.endereco || ''}</p>
                        </div>
                    </div>
                    <div class="prescription-body">
                        <h2>Prescrição</h2>
                        <div class="via-admin">${viaAdmin}</div>
                        <ol class="prescription-list">${prescriptionItems.map(item => `
                            <li>
                                <strong>${item.nome} (${item.forma})</strong>
                                <div class="item-details">
                                    <p><strong>Dosagem:</strong> ${item.dosagem}</p>
                                    <p><strong>Quantidade:</strong> ${item.quantidade}</p>
                                    <p><strong>Posologia:</strong> ${item.posologia}</p>
                                </div>
                            </li>`).join('')}
                        </ol>
                    </div>
                    <div class="date"><p>${today}</p></div>
                    <div class="signature-section">
                        <div class="signature-line"></div>
                        <p>${professional.nome}<br>${professional.registro}</p>
                        <p style="font-size: 0.8em;">(Assinatura e Carimbo)</p>
                    </div>
                    <div class="footer"><p>PHYTOMED ELETRONIC - VERSÃO 1.0</p></div>
                </div>
                <button class="print-button" onclick="window.print()">Imprimir ou Salvar como PDF</button>
            </body></html>`;

        const win = window.open('', '_blank');
        win.document.write(prescriptionHTML);
        win.document.close();
    }

    // --- EVENTOS DE CLICK ---
    document.getElementById('startButton').addEventListener('click', () => { document.getElementById('welcome-screen').classList.remove('active'); document.getElementById('form-screen').classList.add('active'); showStep(0); });
    document.getElementById('nextButton').addEventListener('click', () => { if (currentStep === 2) { if (!generateQuiz()) return; } if (currentStep < steps.length - 1) { currentStep++; showStep(currentStep); } else { generatePrescription(); } });
    document.getElementById('prevButton').addEventListener('click', () => { if (currentStep > 0) { currentStep--; showStep(currentStep); } });

    // Estado Inicial
    showStep(0);
});