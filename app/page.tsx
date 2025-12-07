import { motion } from 'framer-motion';
import { ArrowRight, Home, Ruler, Hammer } from 'lucide-react';
import Link from 'next/link';
import MinimalistHeroDemo from '@/components/minimalist-hero-demo';

export default function HomePage() {
  return (
    <div className=" flex flex-col min-h-screen\>

 {/* 1. HERO SECTION - Minimalist Hero */}
 <MinimalistHeroDemo />

 {/* 2. STATISTICI */}
 <section className=\bg-white py-10 border-b border-gray-100\>
 <div className=\max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center\>
 <div>
 <div className=\text-3xl font-black text-slate-900\>10+</div>
 <div className=\text-sm text-gray-500 font-medium\>ANI EXPERIEN?A</div>
 </div>
 <div>
 <div className=\text-3xl font-black text-orange-600\>50+</div>
 <div className=\text-sm text-gray-500 font-medium\>CASE RIDICATE</div>
 </div>
 <div>
 <div className=\text-3xl font-black text-slate-900\>100%</div>
 <div className=\text-sm text-gray-500 font-medium\>RESPECTARE PROIECT</div>
 </div>
 <div>
 <div className=\text-3xl font-black text-slate-900\>24/7</div>
 <div className=\text-sm text-gray-500 font-medium\>SUPORT TEHNIC</div>
 </div>
 </div>
 </section>

 {/* 3. SERVICII */}
 <section className=\py-20 bg-gray-50\>
 <div className=\max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\>
 <div className=\text-center mb-16\>
 <h2 className=\text-3xl md:text-4xl font-bold text-slate-900 mb-4\>Ce Construim?</h2>
 <p className=\text-gray-600 max-w-2xl mx-auto\>
 Suntem specializa?i pe partea \grea\ a construc?iilor. Acolo unde nu e loc de gre?eala.
 </p>
 </div>

 <div className=\grid md:grid-cols-3 gap-8\>
 {/* Card 1 */}
 <div className=\bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100\>
 <div className=\w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6\>
 <Home size={32} />
 </div>
 <h3 className=\text-xl font-bold text-slate-900 mb-3\>Case la Ro?u</h3>
 <p className=\text-gray-600 mb-6\>
 Pachetul complet de structura: trasare, sapatura, armare, turnare beton, zidarie ?i structura acoperi?ului.
 </p>
 <Link href=\/servicii/case-la-rosu\ className=\text-orange-600 font-bold hover:underline flex items-center\>
 Detalii tehnice <ArrowRight size={16} className=\ml-1\/>
 </Link>
 </div>

 {/* Card 2 */}
 <div className=\bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 relative\>
 <div className=\absolute top-0 right-0 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl\>POPULAR</div>
 <div className=\w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-6\>
 <Ruler size={32} />
 </div>
 <h3 className=\text-xl font-bold text-slate-900 mb-3\>Structuri Beton</h3>
 <p className=\text-gray-600 mb-6\>
 Executam structuri de rezisten?a complexe, funda?ii pentru garduri, placi de beton ?i stâlpi arma?i.
 </p>
 <Link href=\/servicii/structuri-beton\ className=\text-orange-600 font-bold hover:underline flex items-center\>
 Vezi oferta <ArrowRight size={16} className=\ml-1\/>
 </Link>
 </div>

 {/* Card 3 */}
 <div className=\bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100\>
 <div className=\w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-6\>
 <Hammer size={32} />
 </div>
 <h3 className=\text-xl font-bold text-slate-900 mb-3\>Case la Cheie</h3>
 <p className=\text-gray-600 mb-6\>
 Pentru clien?ii care vor sa scape de griji. Preluam proiectul de la zero ?i î?i predam cheile casei finalizate.
 </p>
 <Link href=\/servicii/case-la-cheie\ className=\text-orange-600 font-bold hover:underline flex items-center\>
 Afla mai mult <ArrowRight size={16} className=\ml-1\/>
 </Link>
 </div>
 </div>
 </div>
 </section>

 {/* 4. SEO & LOCALIZATION */}
 <section className=\py-20 bg-white\>
 <div className=\max-w-4xl mx-auto px-4\>
 <h2 className=\text-3xl font-bold text-slate-900 mb-6\>De ce sa lucrezi cu noi în Ilfov?</h2>
 <div className=\prose prose-lg text-gray-600\>
 <p className=\mb-4\>
 Construc?ia unei case este cea mai mare investi?ie pe care o vei face.
 Avem ?antiere active în:
 <span className=\font-semibold text-slate-900\> Corbeanca, Tunari, Otopeni, Domne?ti, Bragadiru, Berceni</span>.
 </p>
 <div className=\bg-blue-50 p-6 rounded-xl border border-blue-100 mt-8\>
 <h4 className=\text-xl font-bold text-blue-900 mb-2\>Transparen?a Totala</h4>
 <p className=\text-blue-800\>
 Î?i oferim un deviz clar pentru manopera ?i materiale înca de la început. Nu exista costuri ascunse.
 </p>
 </div>
 </div>
 </div>
 </section>

 </div>
 );
}
