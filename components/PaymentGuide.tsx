
import React from 'react';

interface PaymentGuideProps {
  onBack: () => void;
}

export const PaymentGuide: React.FC<PaymentGuideProps> = ({ onBack }) => {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-slate-900 text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center bg-slate-900/95 backdrop-blur-md p-4 border-b border-slate-800">
        <button onClick={onBack} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-white text-lg font-bold flex-1 text-center pr-10">상하이 결제 가이드</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-6 pb-24">
        <h1 className="text-white tracking-tight text-[28px] font-extrabold leading-tight mb-3">
          필수 디지털 인프라 구축:<br /><span className="text-primary">결제와 금융</span>
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          상하이는 현금 없는 사회에 가깝습니다. 여행 전 알리페이와 위챗페이 설정은 선택이 아닌 필수입니다.
        </p>

        {/* Steps */}
        <div className="space-y-8">
          <section className="flex flex-col gap-3">
             <div className="flex items-center gap-3">
                <div className="flex items-center justify-center size-8 rounded-full bg-primary text-white font-bold text-sm">1</div>
                <h3 className="text-lg font-bold">앱 설치 및 회원가입</h3>
             </div>
             <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
                <div className="h-40 bg-slate-700 bg-center bg-cover" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDzVMP60qg_S9n8dXEAl3ckuQYxJtyZRSrOnnoeyAvqnwop6odt7j9Drqb0VKLFQ-mpjkzQxL84O6z-CZ19UmNBH5rUJOUmCvJnNGueN_E69yzKYrzjlWloafcs0bJV-ZEWkGS5x6o9mJjR_xTo_OBbLgR1pHVAzJc11frGEfljRYq6tm9FBm_S5mVrymTOPNmAqlIkUCxTfCVCrZ0s0-6A5P4MmSv8aQGAphrTJ96REeSlhI-gs-0pVXih_rgAUlBH3Eg-lgF_8vSH')` }}>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-4 flex flex-col gap-3">
                   <p className="text-gray-300 text-xs">앱스토어에서 'Alipay'를 검색하여 가입하세요. 한국 휴대폰 번호(+82) 인증이 필요합니다.</p>
                   <div className="flex gap-2">
                     <button className="flex-1 py-2 rounded-lg bg-slate-700 text-[10px] font-bold">iOS</button>
                     <button className="flex-1 py-2 rounded-lg bg-slate-700 text-[10px] font-bold">Android</button>
                   </div>
                </div>
             </div>
          </section>

          <section className="flex flex-col gap-3">
             <div className="flex items-center gap-3">
                <div className="flex items-center justify-center size-8 rounded-full bg-primary text-white font-bold text-sm">2</div>
                <h3 className="text-lg font-bold">카드 등록</h3>
             </div>
             <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <p className="text-gray-300 text-xs mb-4">Account > Bank Cards 메뉴에서 + 버튼을 눌러 Visa/Mastercard 카드를 등록하세요.</p>
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 flex gap-3">
                   <span className="material-symbols-outlined text-primary text-[20px]">info</span>
                   <p className="text-[10px] text-blue-100">유효성 확인을 위해 $0.01이 결제되었다가 취소될 수 있습니다.</p>
                </div>
             </div>
          </section>

          <section className="flex flex-col gap-3">
             <div className="flex items-center gap-3">
                <div className="flex items-center justify-center size-8 rounded-full bg-primary text-white font-bold text-sm">3</div>
                <h3 className="text-lg font-bold">실전 사용 방법</h3>
             </div>
             <div className="grid grid-cols-1 gap-3">
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 flex items-center gap-4">
                   <span className="material-symbols-outlined text-purple-400">qr_code_scanner</span>
                   <div>
                     <p className="text-sm font-bold">내 QR 보여주기</p>
                     <p className="text-[10px] text-slate-400">편의점, 대형 상점용</p>
                   </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 flex items-center gap-4">
                   <span className="material-symbols-outlined text-teal-400">photo_camera</span>
                   <div>
                     <p className="text-sm font-bold">상점 QR 스캔하기</p>
                     <p className="text-[10px] text-slate-400">노점상, 소형 식당용</p>
                   </div>
                </div>
             </div>
          </section>
        </div>
      </div>

      <div className="fixed bottom-6 right-6">
        <button className="size-14 rounded-full bg-primary text-white shadow-xl flex items-center justify-center">
          <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>qr_code</span>
        </button>
      </div>
    </div>
  );
};
