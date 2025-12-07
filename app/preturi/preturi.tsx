
import Link from "next/link";
import { ArrowRight, CheckCircle, Hammer, Ruler, Home } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. HERO SECTION */}
      <section className="relative h-[600px] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1628624747186-a941c725611b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-orange-600/20 border border-orange-500 text-orange-400 text-sm font-bold tracking-wider mb-4">
              CONSTRUCȚII ILFOV & BUCUREȘTI
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Nu vindem vise. <br />
              <span className="text-orange-500">Turnăm Betoane.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              Echipă specializată în structuri de rezistență, case la roșu și fundații.
              Respectăm proiectul, termenele și bugetul stabilit.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/preturi"
                className="inline-flex justify-center items-center px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-orange-500/30 text-lg"
              >
                Vezi Prețuri Manoperă
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/portofoliu"
                className="inline-flex justify-center items-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold rounded-xl transition-all"
              >
                Vezi Lucrări Recente
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATISTICI */}
      <section className="bg-white py-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-black text-slate-900">10+</div>
            <div className="text-sm text-gray-500 font-medium">ANI EXPERIENȚĂ</div>
          </div>
          <div>
            <div className="text-3xl font-black text-orange-600">50+</div>
            <div className="text-sm text-gray-500 font-medium">CASE RIDICATE</div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">100%</div>
            <div className="text-sm text-gray-500 font-medium">RESPECTARE PROIECT</div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">24/7</div>
            <div className="text-sm text-gray-500 font-medium">SUPORT TEHNIC</div>
          </div>
        </div>
      </section>

      {/* 3. SERVICII */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Ce Construim?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Suntem specializați pe partea "grea" a construcțiilor. Acolo unde nu e loc de greșeală.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                <Home size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Case la Roșu</h3>
              <p className="text-gray-600 mb-6">
                Pachetul complet de structură: trasare, săpătură, armare, turnare beton, zidărie și structura acoperișului.
              </p>
              <Link href="/servicii/case-la-rosu" className="text-orange-600 font-bold hover:underline flex items-center">
                Detalii tehnice <ArrowRight size={16} className="ml-1"/>
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 relative">
              <div className="absolute top-0 right-0 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">POPULAR</div>
              <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                <Ruler size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Structuri Beton</h3>
              <p className="text-gray-600 mb-6">
                Executăm structuri de rezistență complexe, fundații pentru garduri, plăci de beton și stâlpi armați.
              </p>
              <Link href="/servicii/structuri-beton" className="text-orange-600 font-bold hover:underline flex items-center">
                Vezi oferta <ArrowRight size={16} className="ml-1"/>
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-6">
                <Hammer size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Case la Cheie</h3>
              <p className="text-gray-600 mb-6">
                Pentru clienții care vor să scape de griji. Preluăm proiectul de la zero și îți predăm cheile casei finalizate.
              </p>
              <Link href="/servicii/case-la-cheie" className="text-orange-600 font-bold hover:underline flex items-center">
                Află mai mult <ArrowRight size={16} className="ml-1"/>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SEO & LOCALIZATION */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">De ce să lucrezi cu noi în Ilfov?</h2>
          <div className="prose prose-lg text-gray-600">
            <p className="mb-4">
              Construcția unei case este cea mai mare investiție pe care o vei face.
              Avem șantiere active în:
              <span className="font-semibold text-slate-900"> Corbeanca, Tunari, Otopeni, Domnești, Bragadiru, Berceni</span>.
            </p>
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mt-8">
              <h4 className="text-xl font-bold text-blue-900 mb-2">Transparență Totală</h4>
              <p className="text-blue-800">
                Îți oferim un deviz clar pentru manoperă și materiale încă de la început. Nu există costuri ascunse.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
root@cadtech:~# cat /var/www/constructii-ilfov/app/preturi/page.tsx
"use client";

import { Check, Phone, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function PreturiPage() {
  return (
    <div className="bg-white min-h-screen pb-20">

      {/* HEADER PAGINA */}
      <div className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Prețuri Manoperă Construcții <span className="text-orange-500">2025</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Transparență totală. Fără costuri ascunse. Prețuri valabile pentru București și Ilfov.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-8">

        {/* NOTA IMPORTANTA */}
        <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg shadow-sm mb-12">
          <div className="flex gap-4">
            <AlertCircle className="text-orange-600 shrink-0" />
            <div>
              <h3 className="font-bold text-orange-900">Notă despre prețuri</h3>
              <p className="text-sm text-orange-800 mt-1">
                Prețurile de mai jos sunt estimative și pot varia în funcție de complexitatea proiectului,
                locația exactă (accesul utilajelor) și cantitatea de materiale. Pentru o ofertă fermă,
                avem nevoie de planșele de structură.
              </p>
            </div>
          </div>
        </div>

        {/* TABEL 1: CASE LA ROSU */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
            <span className="bg-blue-600 w-2 h-8 mr-3 rounded-full"></span>
            Construcții Case (Manoperă)
          </h2>
          <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-100">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-slate-900">
                <tr>
                  <th className="p-4 border-b font-bold">Tip Lucrare</th>
                  <th className="p-4 border-b font-bold">Unitate</th>
                  <th className="p-4 border-b font-bold text-right">Preț Estimativ</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-medium text-slate-800">Manoperă Casă la Roșu (Standard)</td>
                  <td className="p-4 text-gray-500">mp construit</td>
                  <td className="p-4 text-right font-bold text-blue-700">60 - 80 €</td>
                </tr>
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-medium text-slate-800">Manoperă Casă la Roșu (Duplex/Complex)</td>
                  <td className="p-4 text-gray-500">mp construit</td>
                  <td className="p-4 text-right font-bold text-blue-700">55 - 75 €</td>
                </tr>
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-medium text-slate-800">Manoperă Casă la Cheie</td>
                  <td className="p-4 text-gray-500">mp construit</td>
                  <td className="p-4 text-right font-bold text-blue-700">250 - 350 €</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* TABEL 2: OPERATIUNI SPECIFICE */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
            <span className="bg-orange-500 w-2 h-8 mr-3 rounded-full"></span>
            Structuri Beton & Fundații
          </h2>
          <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-100">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-slate-900">
                <tr>
                  <th className="p-4 border-b font-bold">Serviciu</th>
                  <th className="p-4 border-b font-bold">Detalii</th>
                  <th className="p-4 border-b font-bold text-right">Preț</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                <tr>
                  <td className="p-4 font-medium">Turnare Fundație Gard</td>
                  <td className="p-4 text-sm text-gray-500">Săpătură, armare, cofrare</td>
                  <td className="p-4 text-right font-bold">180 - 250 Lei / ml</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium">Turnare Placă Beton (Curte)</td>
                  <td className="p-4 text-sm text-gray-500">Include plasă sudată</td>
                  <td className="p-4 text-right font-bold">50 - 80 Lei / mp</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium">Zidărie Cărămidă / BCA</td>
                  <td className="p-4 text-sm text-gray-500">Doar manoperă zidit</td>
                  <td className="p-4 text-right font-bold">180 - 220 Lei / mc</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA FINAL */}
        <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Vrei un preț exact pentru proiectul tău?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Trimite-ne proiectul de arhitectură pe email sau WhatsApp și îți facem o ofertă personalizată în maxim 48 de ore.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:0700000000"
              className="inline-flex justify-center items-center bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold transition-all"
            >
              <Phone className="mr-2" /> Suna-ne Acum
            </a>
            <Link
              href="/contact"
              className="inline-flex justify-center items-center bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold transition-all border border-white/30"
            >
              Cere Ofertă pe Email
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
