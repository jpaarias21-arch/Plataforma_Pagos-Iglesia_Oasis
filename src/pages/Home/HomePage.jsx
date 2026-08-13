import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen">
      
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-40 bg-surface/90 backdrop-blur-md border-b border-outline-variant/20 shadow-sm">
        <div className="flex items-center justify-center px-4 h-14 md:h-16 w-full max-w-container-max mx-auto">
          <div className="h-10 md:h-12 flex items-center justify-center transition-all duration-300">
            <span className="font-serif-elegant font-bold text-xl md:text-2xl text-[#0d1b3e] tracking-tight">
              Oasis Nicoya
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-container-max mx-auto min-h-screen pt-4 md:pt-stack-lg">
        
        {/* Hero Section */}
        <section 
          className="relative px-6 py-16 md:py-24 md:px-margin-desktop mb-6 md:mb-stack-lg text-left bg-cover bg-center overflow-hidden rounded-2xl mx-4 md:mx-0 shadow-lg" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuChfAdNfeJ2Jjit-hwfXFAa4f74tdDjUEHSrwsX8EzVmet4Mk0NDG0EcYfpZ9pKs4PLoGXgMiXUEA74EFcfpH_6Lw-KGLKchTb-usm13Arl3syHsNM-3Mn4Gi3EIKh1Ia931Kp8ddoCRCpFKFDrbVfUP01yMHLxlxRybiqrw4TEXvV7T0XfeIXM38qJ91maHjdf793refn1judrQ2ZhWqVf9XC9LjnbE8i0tFi8ODUtOu9gA9PhmIU')" }}
        >
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          <div className="relative z-10 max-w-2xl">
            <div className="mb-5">
              <div className="inline-flex rounded-2xl bg-black/10 backdrop-blur-[1.5px] border border-white/20 p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.24)]">
                <img
                  src="/assets/images/logo-iglesia-oasis.svg"
                  alt="Logo Iglesia Oasis Nicoya"
                  className="h-14 md:h-16 w-auto object-contain opacity-95 saturate-105 contrast-105"
                />
              </div>
            </div>

            <p className="font-label-md text-xs font-bold tracking-widest text-[#9ff6ac] uppercase mb-4">
              UNA CASA PARA TODOS
            </p>
            <h2 className="font-serif-elegant italic text-[44px] leading-[48px] md:text-[64px] md:leading-[72px] text-white mb-6 drop-shadow-md">
              Bienvenido a<br />Iglesia Oasis<br />Nicoya
            </h2>
            <p className="font-body-md text-lg text-white/90 max-w-lg drop-shadow-sm mb-6">
              Un lugar para conocer a Dios, crecer en comunidad y vivir una fe que transforma.
            </p>
            <button 
              onClick={() => navigate('/verify')}
              className="bg-[#f36c21] hover:bg-[#e05b10] text-white font-bold py-3 px-6 rounded-full transition-all shadow-md active:scale-95"
            >
              Inscribirme a Retiro / Evento
            </button>
          </div>
        </section>

        {/* Legendarios Featured Card */}
        <section className="px-4 md:px-margin-desktop mb-6 flex justify-center md:mb-12">
          <div 
            onClick={() => navigate('/verify')}
            className="w-full max-w-sm rounded-2xl md:rounded-3xl overflow-hidden glass-card relative h-36 md:h-64 flex items-center justify-center p-4 md:p-6 group cursor-pointer shadow-lg" 
            style={{ backgroundColor: 'rgb(243, 108, 33)' }}
          >
            <img 
              alt="Legendarios Logo" 
              className="relative z-10 h-full md:w-4/5 md:h-auto object-contain drop-shadow-sm" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcUMgyqPpGaK4Q9ijkmpL_HOpDrcJEfDnvufwqyKtljbNasg_QzJJicCzrxZBUkwzoZQvgshjFh27iOnp2nViKxYKay_J_LDyXvKn2vL5uItzYDY95WGA_TmSJLcTjzUpvdeVcuYSK5eDGUi6OnUP019U8b955Phuhuq-603gtpuujkgcocjOXo-ivv7O6w9Ebsl8QnK8t1c7xhqtChzF8famtXrZzo1LbAuqilwcL_Bo0Mu6hn0wuwPYRSmAdjoYZ" 
            />
            <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[18px] md:text-[24px] text-[#f36c21]">arrow_forward</span>
            </div>
          </div>
        </section>

        {/* Fogata Legendaria Featured Card */}
        <section className="px-4 md:px-margin-desktop mb-6 flex justify-center md:mb-12">
          <div
            onClick={() => navigate('/verify')}
            className="w-full max-w-sm rounded-2xl md:rounded-3xl overflow-hidden glass-card relative h-36 md:h-64 flex items-center justify-center p-4 md:p-6 group cursor-pointer shadow-lg"
            style={{ backgroundColor: 'rgb(243, 108, 33)' }}
          >
            <div className="relative z-10 text-center text-black leading-none">
              <p className="text-[12px] md:text-sm font-semibold tracking-[0.18em] uppercase">Evento Especial</p>
              <h3 className="text-[30px] md:text-[56px] font-black italic tracking-tight">Fogata</h3>
              <h3 className="text-[30px] md:text-[56px] font-black italic tracking-tight">Legendaria</h3>
            </div>
            <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[18px] md:text-[24px] text-[#f36c21]">arrow_forward</span>
            </div>
          </div>
        </section>

        {/* Eventos Destacados */}
        <section className="px-4 md:px-margin-desktop mb-6 flex flex-col items-center gap-4 md:gap-6 md:mb-12">
          <FeaturedEventCard
            title="Celebremos la Vida"
            imageSrc="https://lh3.googleusercontent.com/aida/AP1WRLtOuwyYZGqfDCcRLyXvfjOo17Q0cK1VxQhuZMYD8zOU7x4PthukCH-BYT-CC9LWv3riQP6gEWYyx68z5ync6ezLrhuc2giLphagcrL31ZcLdoM2r2E0CWmcrpcIlPmq0F6vnnve5Ei-VaDxj0h2pmZP8F3SFdkjGd5OBlQGv33r1Ey7uVZXoHKNgfv774HDfA1JysxNU1XqPtjWZNXNWk-kq5GMH5d2ER8596f0-Scyvs6gv5385ojT"
            overlayClass="from-[#c67c00]/90 via-[#c67c00]/35 to-[#c67c00]/10"
            to="/verify"
          />

          <FeaturedEventCard
            title="Lanzamiento"
            imageSrc="https://lh3.googleusercontent.com/aida/AP1WRLv8COvrwr-Ef9em9awTnFoAXLU1dkcwKeSjuun8GEJXVfZi-dUuXDICcxgzTX79HioCVa_qTKcpONeIjKYm713cdDqm0-lM7vAxMESOBjHEn1RUcIwGwINrH0kxxJDqyL1qkhJ_hhZ7J4S10msC0LaUehTF98N_PBrb3YH4IDyO70jpEwxcPBVt-yzY20ryQpigNjntTARTKZ1ubhtRBpV7IsnJexqr4wnOg3GU1H8sGUpCaKlE6qCpRg"
            overlayClass="from-[#f36c21]/90 via-[#f36c21]/35 to-[#f36c21]/10"
            to="/verify"
          />

          <FeaturedEventCard
            title="Vuelta al Corazon"
            imageSrc="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80"
            overlayClass="from-[#0d1b3e]/90 via-[#0d1b3e]/35 to-[#0d1b3e]/10"
            to="/verify"
          />
        </section>

        {/* Devocional Featured Card */}
        <section className="px-4 md:px-margin-desktop mb-8 flex justify-center md:mb-12">
          <Link
            to="/verify"
            className="w-full max-w-sm rounded-2xl md:rounded-3xl overflow-hidden relative group h-52 md:h-72 shadow-lg"
          >
            <img
              alt="Devocional"
              className="absolute inset-0 w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida/AP1WRLs--SpBYmVcx8So9_-t8NCaqcO0rgjog2Ijp2GFA3DhzhKJ3pkEwtkdftOgX5rb18oTOYP_HeTO0WdafOO06wQl6cndPHRYFehzIj4JMyvaVE3VNy9AQ0WsO_VQCykzBIqt-sB2XzQInI0OuLRTac2-PsZ_77Gv9fPDUBX6W0QqvvIjl7ydqZNn3F9rX2GK_ShmfWLdwHtITsK4CfSz-St3ytLY0eclr18HXVHgXUiRyx3CzwlyBPCSXQ"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b3e]/90 via-[#0d1b3e]/30 to-transparent" />
            <div className="absolute inset-y-0 left-0 p-5 md:p-8 flex flex-col justify-center max-w-[82%]">
              <div className="bg-white/10 backdrop-blur-md rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center mb-4 border border-white/20">
                <span className="material-symbols-outlined text-[20px] md:text-[24px] text-white">wb_sunny</span>
              </div>
              <h3 className="text-4xl md:text-[40px] text-white mb-2 font-bold leading-tight">Devocional</h3>
              <p className="font-body-md text-base md:text-lg text-white/90 line-clamp-3 md:line-clamp-none">
                Encuentra tu proposito y renueva tu espiritu con recursos disenados para tu crecimiento personal.
              </p>
            </div>
          </Link>
        </section>
      </main>

    </div>
  );
}

function FeaturedEventCard({ title, imageSrc, overlayClass, to }) {
  return (
    <Link
      to={to}
      className="w-full max-w-sm rounded-2xl md:rounded-3xl overflow-hidden relative group h-40 md:h-56 shadow-lg"
    >
      <img
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        src={imageSrc}
      />
      <div className={`absolute inset-0 bg-gradient-to-r ${overlayClass}`} />
      <div className="absolute inset-0 p-5 md:p-7 flex items-end">
        <h3 className="text-white text-[1.95rem] md:text-[2.4rem] font-bold leading-tight drop-shadow-md max-w-[80%]">
          {title}
        </h3>
      </div>
      <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shadow-sm">
        <span className="material-symbols-outlined text-[18px] md:text-[24px] text-[#f36c21]">arrow_forward</span>
      </div>
    </Link>
  );
}