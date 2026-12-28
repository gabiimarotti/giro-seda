import React, { useState } from 'react';
import { 
  Leaf, 
  MapPin, 
  Scale, 
  DollarSign, 
  ChevronLeft, 
  CheckCircle2, 
  FileText, 
  Home, 
  Clock, 
  AlertCircle,
  Truck,
  Image as ImageIcon,
  CalendarDays
} from 'lucide-react';

// --- MOCK DATA ---
const MOCK_LOTS = [
  { 
    id: 1, 
    type: 'Resíduo de Fiação', 
    title: 'Lote de Crisálida Fresca', 
    weight: '825 kg', 
    price: 'R$ 1.200,00', 
    locationShort: 'Londrina - PR',
    address: 'Rodovia PR-445, Km 82, Zona Rural, Londrina/PR - CEP: 86080-000',
    seller: 'Fiação Esperança (CNPJ Verificado)', 
    availableSince: 'Há 2 horas', 
    dateGenerated: '13/05/2026 às 06:00', // Data do cozimento
    tag: 'Crisálida (Pupa)',
    color: 'bg-orange-100 text-orange-800',
    description: 'Crisálida pura resultante do processo de desgomagem e desenrolamento. Produto úmido, alta necessidade de retirada rápida para evitar fermentação.',
    imageUrl: 'http://googleusercontent.com/image_collection/image_retrieval/12589215799218780065' // Imagem representativa da seda/casulos
  },
  { 
    id: 2, 
    type: 'Resíduo de Manejo', 
    title: 'Cama do Bicho-da-Seda', 
    weight: '3.450 kg', 
    price: 'R$ 450,00', 
    locationShort: 'Maringá - PR', 
    address: 'Estrada Morangueira, Lote 45, Gleba Ribeirão, Maringá/PR - CEP: 87035-900',
    seller: 'Sítio São João (Produtor Familiar)', 
    availableSince: 'Ontem', 
    dateGenerated: '12/05/2026', // Data da limpeza da cama
    tag: 'Biofertilizante',
    color: 'bg-green-100 text-green-800',
    description: 'Mistura de sobras de folhas de amoreira e dejetos da lagarta. Material seco, ensacado em bags de 500kg, pronto para carregamento.',
    imageUrl: 'http://googleusercontent.com/image_collection/image_retrieval/2524822867017081069' // Imagem de adubo/terra
  },
  { 
    id: 3, 
    type: 'Resíduo Florestal', 
    title: 'Galhadas de Amoreira', 
    weight: '5.200 kg', 
    price: 'R$ 500,00', 
    locationShort: 'Astorga - PR', 
    address: 'Rodovia PR-218, Km 12, Sítio Boa Vista, Astorga/PR - CEP: 86730-000',
    seller: 'Fazenda Vale Verde', 
    availableSince: '10/05/2026', 
    dateGenerated: '05/05/2026', // Data da poda
    tag: 'Biomassa',
    color: 'bg-amber-100 text-amber-800',
    description: 'Galhos grossos provenientes da poda de inverno da amoreira. Material empilhado no pátio da propriedade, acesso livre para caminhão truck.',
    imageUrl: 'http://googleusercontent.com/image_collection/image_retrieval/12302445237560945998' // Imagem de galhos/lenha
  },
];

export default function GiroSedaMockup() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'details', 'success'
  const [selectedLot, setSelectedLot] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleOpenDetails = (lot) => {
    setSelectedLot(lot);
    setCurrentView('details');
  };

  const handleBuy = () => {
    setIsProcessing(true);
    // Simula o tempo de processamento
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentView('success');
    }, 1500);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedLot(null);
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 font-sans">
      
      {/* PHONE FRAME */}
      <div className="w-[375px] h-[812px] bg-gray-50 rounded-[3rem] border-[12px] border-gray-900 shadow-2xl relative overflow-hidden flex flex-col">
        
        {/* STATUS BAR */}
        <div className="h-7 w-full bg-transparent absolute top-0 left-0 flex items-center justify-between px-6 z-50 text-xs font-semibold text-gray-800 drop-shadow-md">
          <span>08:35</span>
          <div className="flex space-x-2">
            <div className="w-4 h-4 rounded-full bg-black/20"></div>
          </div>
        </div>
        
        {/* NOTCH */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-gray-900 rounded-b-3xl z-50"></div>

        {/* --- VIEW: HOME (MARKETPLACE) --- */}
        {currentView === 'home' && (
          <div className="flex flex-col h-full pt-12 pb-20">
            {/* Header */}
            <div className="px-6 py-4 bg-white shadow-sm flex justify-between items-center z-10">
              <div>
                <h1 className="text-2xl font-bold text-emerald-900">GiroSeda</h1>
                <p className="text-xs text-emerald-600 font-medium">Bolsa de Subprodutos</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                <Leaf size={20} />
              </div>
            </div>

            {/* Content List */}
            <div className="flex-1 overflow-y-auto px-4 py-6 bg-gray-100 space-y-4">
              <h2 className="text-gray-800 font-bold mb-4 px-2">Lotes Disponíveis</h2>
              
              {MOCK_LOTS.map((lot) => (
                <div 
                  key={lot.id} 
                  onClick={() => handleOpenDetails(lot)}
                  className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden active:scale-[0.98] transition-transform cursor-pointer"
                >
                  {/* Photo Preview (Top Half) */}
                  <div className="h-32 w-full bg-gray-200 relative">
                    <img src={lot.imageUrl} alt={lot.title} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-gray-700 flex items-center">
                      <ImageIcon size={12} className="mr-1" /> Foto do Produtor
                    </div>
                  </div>

                  {/* Info (Bottom Half) */}
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${lot.color}`}>
                        {lot.tag}
                      </span>
                    </div>
                    
                    <h3 className="font-bold text-gray-800 text-lg leading-tight mb-1">{lot.title}</h3>
                    <p className="text-xs text-gray-500 mb-3">{lot.seller}</p>
                    
                    <div className="flex justify-between items-end border-t border-gray-100 pt-3">
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Peso Estimado</p>
                        <p className="font-bold text-gray-800 flex items-center">
                          <Scale size={14} className="text-emerald-600 mr-1" /> {lot.weight}
                        </p>
                      </div>
                      <div className="text-right">
                         <p className="text-[10px] text-gray-400 mb-0.5">Valor do Lote</p>
                        <p className="font-bold text-emerald-700 text-lg leading-none">{lot.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Navigation */}
            <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 flex justify-around py-4 pb-6 px-2 z-20">
              <div className="flex flex-col items-center text-emerald-700">
                <Home size={24} />
                <span className="text-[10px] mt-1 font-semibold">Mercado</span>
              </div>
              <div className="flex flex-col items-center text-gray-400">
                <FileText size={24} />
                <span className="text-[10px] mt-1">Meus Documentos</span>
              </div>
            </div>
          </div>
        )}

        {/* --- VIEW: LOT DETAILS --- */}
        {currentView === 'details' && selectedLot && (
          <div className="flex flex-col h-full bg-gray-50 z-20">
            {/* Top Bar transparent overlay */}
            <div className="absolute top-12 left-4 z-30">
              <button 
                onClick={handleBackToHome}
                className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-md text-gray-800"
              >
                <ChevronLeft size={24} />
              </button>
            </div>

            {/* Real Image Area */}
            <div className="h-72 w-full bg-gray-300 relative">
               <img src={selectedLot.imageUrl} alt={selectedLot.title} className="w-full h-full object-cover" />
               <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>
               <div className="absolute bottom-4 left-6 text-white">
                  <span className={`text-xs font-bold px-2 py-1 rounded bg-white/20 backdrop-blur mb-2 inline-block`}>
                    {selectedLot.type}
                  </span>
                  <h2 className="text-2xl font-bold drop-shadow-md">{selectedLot.title}</h2>
               </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 pb-28 bg-gray-50 relative z-10">
              
              {/* Preço e Peso Hero */}
              <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                 <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Valor Total</p>
                    <p className="text-2xl font-bold text-emerald-700">{selectedLot.price}</p>
                 </div>
                 <div className="text-right">
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Peso Específico</p>
                    <p className="text-xl font-bold text-gray-800">{selectedLot.weight}</p>
                 </div>
              </div>

              {/* Data de Geração / Cozimento */}
              <div className="flex items-center mb-6 p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                <CalendarDays size={20} className="text-blue-600 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-blue-900 uppercase">Data de Geração / Cozimento</p>
                  <p className="text-sm text-blue-800">{selectedLot.dateGenerated}</p>
                </div>
              </div>

              {/* Descrição */}
              <div className="mb-6">
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Descrição e Condição</h3>
                <p className="text-sm text-gray-600 leading-relaxed bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                  {selectedLot.description}
                </p>
              </div>

              {/* Localização e Logística */}
              <div className="space-y-3 mb-6">
                <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-start mb-2">
                    <MapPin size={18} className="text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Endereço de Retirada</p>
                      <p className="text-sm text-gray-800 mt-1 leading-snug">{selectedLot.address}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <Truck size={18} className="text-amber-600 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase">Logística (FOB)</p>
                    <p className="text-sm text-gray-800">Frete e carregamento por conta do comprador.</p>
                  </div>
                </div>
              </div>

              {/* Compliance Box */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start">
                <AlertCircle size={20} className="text-emerald-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-emerald-800 mb-1">Emissão Legal Integrada</h4>
                  <p className="text-xs text-emerald-700">Ao confirmar, o sistema gerará o PGRS e vinculará a responsabilidade do lote ao seu CNPJ.</p>
                </div>
              </div>
            </div>

            {/* Buy Bottom Bar */}
            <div className="absolute bottom-0 w-full bg-white p-5 pb-8 border-t border-gray-100 shadow-[0_-15px_30px_rgba(0,0,0,0.08)] z-20">
              <button 
                onClick={handleBuy}
                disabled={isProcessing}
                className="w-full bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white font-bold py-4 rounded-xl flex items-center justify-center transition-colors shadow-lg"
              >
                {isProcessing ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Emitindo Documentação...
                  </span>
                ) : (
                  <>
                    <FileText size={20} className="mr-2" />
                    Gerar PGRS e Comprar Lote
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* --- VIEW: SUCCESS --- */}
        {currentView === 'success' && (
          <div className="flex flex-col h-full bg-emerald-600 text-white justify-center items-center p-8 text-center z-40 relative">
            
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 animate-[bounce_1s_ease-in-out]">
              <CheckCircle2 size={60} className="text-white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-2">Lote Garantido!</h2>
            <p className="text-emerald-100 mb-8 font-medium">Transação registrada com sucesso.</p>
            
            <div className="bg-white text-gray-800 rounded-2xl p-6 shadow-xl w-full max-w-xs mb-8 text-left">
              <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-full mb-4 mx-auto">
                 <FileText size={24} className="text-emerald-700" />
              </div>
              <h3 className="text-center font-bold mb-4 border-b pb-2">Documentos Gerados</h3>
              
              <ul className="space-y-3 text-sm">
                 <li className="flex justify-between">
                    <span className="text-gray-500">PGRS:</span>
                    <span className="font-mono text-emerald-600 font-bold">#4829-PR</span>
                 </li>
                 <li className="flex justify-between">
                    <span className="text-gray-500">CNPJ Destino:</span>
                    <span className="font-mono">82.***.***/0001-90</span>
                 </li>
                 <li className="flex justify-between border-t pt-2 mt-2">
                    <span className="font-bold">Status:</span>
                    <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">Aprovado SINIR</span>
                 </li>
              </ul>
            </div>

            <p className="text-xs text-emerald-50 mb-8 max-w-xs mx-auto opacity-90 leading-relaxed">
              O PDF completo do PGRS e os dados de contato do gerador para agendamento do frete foram enviados para o seu e-mail.
            </p>

            <button 
              onClick={handleBackToHome}
              className="w-full max-w-xs bg-emerald-900 text-white font-bold py-4 rounded-xl flex items-center justify-center hover:bg-gray-900 transition-colors shadow-lg"
            >
              Voltar aos Lotes
            </button>
          </div>
        )}

      </div>
    </div>
  );
}