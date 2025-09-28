export default function SiteW35KineSport() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo-w35.png" alt="W35 Kiné Sport" className="h-8" />
            <span className="font-semibold text-lg hidden sm:inline">W35 Kiné Sport</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#specialites" className="hover:text-blue-600">Spécialités</a>
            <a href="#equipe" className="hover:text-blue-600">Équipe</a>
            <a href="#tarifs" className="hover:text-blue-600">Tarifs</a>
            <a href="#galerie" className="hover:text-blue-600">Galerie</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:0954124160" className="text-sm">📞 09 54 12 41 60</a>
            <a href="#rdv" className="px-4 py-2 rounded-2xl bg-blue-600 text-white text-sm shadow">Prendre RDV</a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50"/>
        <div className="max-w-6xl mx-auto px-4 py-20 relative">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                Kinésithérapie du sport & rachis à <span className="text-blue-700">Paris 12</span>
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Rééducation musculo‑squelettique, méthode McKenzie (MDT), réathlétisation après blessure.
                Accompagnement des coureurs, traileurs, cyclistes et sportifs de tous niveaux.
              </p>
              <div className="mt-6 flex flex-wrap gap-3" id="rdv">
                <a href="https://www.doctolib.fr/masseur-kinesitherapeute/paris/timothee-tournemine" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-blue-600 text-white shadow">Prendre RDV – Timothée</a>
                <a href="https://www.doctolib.fr/masseur-kinesitherapeute/paris/emma-hauser" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-blue-600 text-white shadow">Prendre RDV – Emma</a>
                <a href="https://www.doctolib.fr/masseur-kinesitherapeute/paris/aaron-balensi" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-blue-600 text-white shadow">Prendre RDV – Aaron</a>
                <a href="https://www.doctolib.fr/osteopathe/arcueil/etienne-taupin?pid=practice-250965" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-blue-600 text-white shadow">Prendre RDV – Ostéo Étienne</a>
                <a href="#contact" className="px-4 py-2 rounded-xl border">Nous contacter</a>
              </div>
            </div>
            <div className="rounded-3xl shadow-xl overflow-hidden">
              <img src="/images/plateau-1.jpg" alt="Plateau de rééducation W35 Kiné Sport" className="w-full h-72 object-cover"/>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold">Services</h2>
        <p className="text-gray-600 mt-2">Bilan individualisé, rééducation active, éducation thérapeutique et plan de reprise du sport.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            {title:'Bilan & diagnostic kiné',desc:'Interrogatoire, tests fonctionnels, objectifs partagés, plan de soins.'},
            {title:'Rééducation musculo‑squelettique',desc:'Épaule, genou, hanche, cheville, rachis. Douleurs et suites de blessure.'},
            {title:'Kiné du sport & réathlétisation',desc:'Retour au running, trail, vélo ; planification de la charge et prévention des rechutes.'},
          ].map((s,i)=> (
            <div key={i} className="p-6 bg-white rounded-2xl border shadow-sm">
              <h3 className="font-semibold text-lg">{s.title}</h3>
              <p className="text-gray-600 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="specialites" className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold">Spécialités</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="p-6 bg-white rounded-2xl border">
              <h3 className="font-medium">Méthode McKenzie (MDT)</h3>
              <p className="text-gray-600 mt-2">Approche centrée patient pour douleurs de rachis et articulaires, auto‑traitement et prévention des récidives.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border">
              <h3 className="font-medium">Course à pied, trail, vélo</h3>
              <p className="text-gray-600 mt-2">Programmation de la charge, conseils matériel, retour progressif et spécifique à la discipline.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="equipe" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold">L’équipe</h2>
        <p className="text-gray-600 mt-2">Trois kinés passionnés par le mouvement et la performance, et un ostéopathe présent les mardis & jeudis.</p>
        <div className="grid md:grid-cols-4 gap-6 mt-8">
          {[
            {name:'Aaron Balensi',role:'Masseur‑Kinésithérapeute – MSK & sport',link:'https://www.doctolib.fr/masseur-kinesitherapeute/paris/aaron-balensi', img:'/images/portrait-aaron.jpg'},
            {name:'Timothée Tournemine',role:'Masseur‑Kinésithérapeute – Kiné du sport, MDT',link:'https://www.doctolib.fr/masseur-kinesitherapeute/paris/timothee-tournemine', img:'/images/portrait-timothee.jpg'},
            {name:'Emma Hauser',role:'Masseur‑Kinésithérapeute – MSK & sport',link:'https://www.doctolib.fr/masseur-kinesitherapeute/paris/emma-hauser', img:'/images/cabinet-1.jpg'},
            {name:'Étienne Taupin',role:'Ostéopathe D.O – présent les mardis & jeudis',link:'https://www.doctolib.fr/osteopathe/arcueil/etienne-taupin?pid=practice-250965', img:'/images/portrait-etienne.jpg'},
          ].map((p,i)=> (
            <div key={i} className="p-6 bg-white rounded-2xl border shadow-sm flex flex-col">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-gray-100">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover"/>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-gray-600 text-sm">{p.role}</p>
              </div>
              <div className="mt-3">
                <a href={p.link} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">Prendre RDV</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="tarifs" className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold">Tarifs</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              {title:'Séance conventionnée',price:'Selon NGAP',desc:'Prise en charge carte Vitale. Dépassement d’exigence possible selon horaires/spécificités.'},
              {title:'Bilan approfondi (1h)',price:'80 €',desc:'Analyse détaillée, objectifs, plan structuré.'},
              {title:'Coaching / Suivi sport',price:'80 €',desc:'Programme individualisé (running/trail/vélo).'},
            ].map((t,i)=> (
              <div key={i} className="p-6 bg-white rounded-2xl border">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold">{t.title}</h3>
                  <div className="text-xl font-bold">{t.price}</div>
                </div>
                <p className="text-gray-600 mt-2 text-sm">{t.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">* Mettez à jour ces montants selon vos tarifs réels et la réglementation en vigueur.</p>
        </div>
      </section>

      <section id="galerie" className="bg-gray-50">
        <div className="max-w-6xl mx_auto px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold">Galerie</h2>
          <p className="text-gray-600 mt-2">Un aperçu du cabinet et du plateau technique.</p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            {['/images/plateau-1.jpg','/images/plateau-2.jpg','/images/cabinet-1.jpg','/images/cabinet-2.jpg'].map((src,i)=> (
              <div key={i} className="rounded-2xl overflow-hidden border">
                <img src={src} alt={`Photo cabinet W35 n°${i+1}`} className="w-full h-72 object-cover"/>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold">Contact & accès</h2>
        <div className="grid md:grid-cols-2 gap-8 mt-6">
          <div className="space-y-3">
            <p><span className="font-medium">📍 Adresse :</span> <a className="underline" href="https://www.google.com/maps/search/?api=1&query=35+Rue+de+Wattignies+75012+Paris" target="_blank" rel="noreferrer">35 Rue de Wattignies, 75012 Paris</a></p>
            <p><span className="font-medium">📞 Téléphone :</span> <a href="tel:0954124160" className="underline">09 54 12 41 60</a></p>
            <p><span className="font-medium">✉️ Email :</span> <a href="mailto:w35kinesport@gmail.com" className="underline">w35kinesport@gmail.com</a></p>
            <p><span className="font-medium">🚇 Métro :</span> Daumesnil · Michel Bizot</p>
            <p><span className="font-medium">♿ Accès :</span> PMR</p>
            <p><span className="font-medium">🕒 Horaires :</span> Lundi – Vendredi 8h–20h (fermé samedi & dimanche)</p>
            <div className="flex gap-3 mt-4">
              <a href="https://www.google.com/maps/search/?api=1&query=35+Rue+de+Wattignies+75012+Paris" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl border">Itinéraire</a>
              <a href="mailto:w35kinesport@gmail.com" className="px-4 py-2 rounded-xl bg-blue-600 text-white">Écrire au cabinet</a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border">
            <iframe title="Plan" className="w-full h-80" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=35+Rue+de+Wattignies+75012+Paris&output=embed" />
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 text-sm text-gray-700">
          <div className="flex items-center gap-3">
            <img src="/logo-w35.png" alt="W35 Kiné Sport" className="h-10" />
            <div>
              <div className="font-semibold">W35 Kiné Sport</div>
              <div className="text-gray-500">Paris 12 – Rééducation & performance</div>
            </div>
          </div>
          <div>
            <div className="font-semibold mb-2">Contact</div>
            <ul className="space-y-1">
              <li>Cabinet : <a href="tel:0954124160" className="underline">09 54 12 41 60</a></li>
              <li>Timothée : <a href="tel:0769150143" className="underline">07 69 15 01 43</a></li>
              <li>Emma : <a href="tel:0646831436" className="underline">06 46 83 14 36</a></li>
              <li>Aaron : <a href="tel:0749118093" className="underline">07 49 11 80 93</a></li>
              <li>Étienne (ostéo) : <a href="tel:0677319088" className="underline">06 77 31 90 88</a></li>
              <li>Email : <a href="mailto:w35kinesport@gmail.com" className="underline">w35kinesport@gmail.com</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Accès</div>
            <p><a href="https://www.google.com/maps/search/?api=1&query=35+Rue+de+Wattignies+75012+Paris" target="_blank" rel="noreferrer" className="underline">35 Rue de Wattignies, 75012 Paris</a></p>
            <p className="mt-1">🚇 Métro : Daumesnil · Michel Bizot</p>
            <p className="mt-1">♿ Accès PMR</p>
            <p className="mt-1">🕒 Lundi – Vendredi 8h–20h (fermé samedi & dimanche)</p>
            <div className="mt-4 flex gap-4">
              <a href="#mentions" className="hover:underline">Mentions légales</a>
              <a href="#confidentialite" className="hover:underline">Confidentialité</a>
            </div>
            <div className="text-gray-500 mt-4">© {new Date().getFullYear()} W35 Kiné Sport</div>
          </div>
        </div>
      </footer>
    </div>
  );
}