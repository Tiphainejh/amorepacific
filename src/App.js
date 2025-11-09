import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const AmorepacificPDFReport = () => {
  const problemData = [
    { category: 'Tensions\nCorée-Occident', count: 16 },
    { category: 'Communication\nHQ-Local', count: 14 },
    { category: 'Hiérarchie\ncoréenne', count: 5 },
    { category: 'Vision\nglobale', count: 4 },
    { category: 'Discrimination\nDiversité', count: 5 }
  ];

  const positiveData = [
    { category: 'Équipes\nlocales', count: 11 },
    { category: 'Opportunités\ninternationales', count: 3 },
    { category: 'Exposition\nglobale', count: 5 },
    { category: 'Efforts\ndirection', count: 1 },
    { category: 'Apprentissage\ninterculturel', count: 4 }
  ];

  const ratioData = [
    { name: 'Problématiques', value: 44 },
    { name: 'Aspects positifs', value: 24 }
  ];

  const radarData = [
    { dimension: 'Communication', negative: 14, positive: 3 },
    { dimension: 'Diversité', negative: 5, positive: 5 },
    { dimension: 'Culture équipe', negative: 5, positive: 11 },
    { dimension: 'Vision globale', negative: 4, positive: 5 },
    { dimension: 'Structure', negative: 16, positive: 0 }
  ];

  const COLORS = ['#ef4444', '#22c55e'];

  return (
    <div className="bg-white p-12 max-w-[1200px] mx-auto">
      {/* Page 1: Header + Overview */}
      <div className="mb-16 page-break">
        <div className="text-center mb-12 border-b-4 border-blue-600 pb-6">
          <h1 className="text-5xl font-bold text-slate-800 mb-3">
            Management Interculturel
          </h1>
          <h2 className="text-3xl text-blue-600 mb-4">Amorepacific</h2>
          <p className="text-xl text-slate-600">
            Analyse de 68 avis Glassdoor sur les pratiques interculturelles
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-3 gap-6 mb-12">
          <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500 text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">44</div>
            <div className="text-sm text-slate-600 uppercase">Avis négatifs</div>
            <div className="text-2xl text-red-500 mt-2">65%</div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500 text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">24</div>
            <div className="text-sm text-slate-600 uppercase">Avis positifs</div>
            <div className="text-2xl text-green-500 mt-2">35%</div>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500 text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">7</div>
            <div className="text-sm text-slate-600 uppercase">Problématiques clés</div>
            <div className="text-2xl text-blue-500 mt-2">identifiées</div>
          </div>
        </div>

        {/* Graphiques côte à côte */}
        <div className="grid grid-cols-2 gap-8 mb-12">
          <div className="border-2 border-slate-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-red-600 mb-4 text-center">
              Problématiques par catégorie
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={problemData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" fontSize={11} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="border-2 border-slate-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-green-600 mb-4 text-center">
              Aspects positifs par catégorie
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={positiveData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" fontSize={11} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Page 2: Ratio & Radar */}
      <div className="mb-16 page-break">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 border-b-2 pb-3">
          Analyse comparative
        </h2>
        
        <div className="grid grid-cols-2 gap-8 mb-12">
          <div className="border-2 border-slate-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">
              Ratio global négatif/positif
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ratioData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={100}
                  dataKey="value"
                >
                  {ratioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="border-2 border-slate-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">
              Analyse par dimension
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="dimension" fontSize={12} />
                <PolarRadiusAxis />
                <Radar name="Négatif" dataKey="negative" stroke="#ef4444" fill="#ef4444" fillOpacity={0.5} />
                <Radar name="Positif" dataKey="positive" stroke="#22c55e" fill="#22c55e" fillOpacity={0.5} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Insight Box */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">💡 Insight Principal</h3>
          <p className="text-lg leading-relaxed">
            <strong>Paradoxe structurel :</strong> 65% des avis soulignent des problématiques interculturelles au niveau corporate 
            (HQ coréen vs filiales), tandis que les équipes locales sont décrites positivement. 
            Le problème réside dans la <strong>structure organisationnelle et le management expatrié coréen</strong>, 
            pas dans les relations quotidiennes entre collègues.
          </p>
        </div>
      </div>

      {/* Page 3: Tableau des 7 problématiques */}
      <div className="mb-16 page-break">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 border-b-2 pb-3">
          Synthèse des 7 problématiques interculturelles
        </h2>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-800 text-white">
              <th className="border p-3 text-left w-8">#</th>
              <th className="border p-3 text-left">Problématique</th>
              <th className="border p-3 text-left">Description</th>
              <th className="border p-3 text-center w-24">Gravité</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-red-50">
              <td className="border p-3 font-bold text-red-600">1</td>
              <td className="border p-3 font-semibold">Communication Korea-International</td>
              <td className="border p-3">Barrière linguistique, directives top-down de Séoul, reporting excessif</td>
              <td className="border p-3 text-center"><span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">HAUTE</span></td>
            </tr>
            <tr className="bg-red-50">
              <td className="border p-3 font-bold text-red-600">2</td>
              <td className="border p-3 font-semibold">Clash de valeurs</td>
              <td className="border p-3">Culture hiérarchique coréenne vs attentes occidentales horizontales</td>
              <td className="border p-3 text-center"><span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">HAUTE</span></td>
            </tr>
            <tr className="bg-red-50">
              <td className="border p-3 font-bold text-red-600">3</td>
              <td className="border p-3 font-semibold">Discrimination systémique</td>
              <td className="border p-3">Préférence pour expatriés coréens aux postes de direction, même avec faible anglais</td>
              <td className="border p-3 text-center"><span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">HAUTE</span></td>
            </tr>
            <tr className="bg-yellow-50">
              <td className="border p-3 font-bold text-yellow-600">4</td>
              <td className="border p-3 font-semibold">Inadaptation culturelle</td>
              <td className="border p-3">Pratiques managériales coréennes (heures sup. non payées, soumission) inappropriées en Occident</td>
              <td className="border p-3 text-center"><span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">MOYENNE</span></td>
            </tr>
            <tr className="bg-red-50">
              <td className="border p-3 font-bold text-red-600">5</td>
              <td className="border p-3 font-semibold">Sexisme culturel</td>
              <td className="border p-3">Comportements sexistes des expatriés coréens mentionnés explicitement</td>
              <td className="border p-3 text-center"><span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">HAUTE</span></td>
            </tr>
            <tr className="bg-yellow-50">
              <td className="border p-3 font-bold text-yellow-600">6</td>
              <td className="border p-3 font-semibold">Absence de vision globale</td>
              <td className="border p-3">Mentalité locale malgré présence internationale, manque de recherche sur marchés locaux</td>
              <td className="border p-3 text-center"><span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">MOYENNE</span></td>
            </tr>
            <tr className="bg-yellow-50">
              <td className="border p-3 font-bold text-yellow-600">7</td>
              <td className="border p-3 font-semibold">Paradoxe structurel</td>
              <td className="border p-3">Bonne culture au niveau des équipes locales MAIS problèmes au niveau corporate/HQ</td>
              <td className="border p-3 text-center"><span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">MOYENNE</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Page 4: Tableaux détaillés avec IDs */}
      <div className="page-break">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 border-b-2 pb-3">
          Avis détaillés - Tensions Corée-Occident (16 avis)
        </h2>
        
        <table className="w-full border-collapse text-sm mb-8">
          <thead>
            <tr className="bg-red-600 text-white">
              <th className="border p-2 text-left w-40">ID Review</th>
              <th className="border p-2 text-left">Citation</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['empReview_41083234', 'Mauvaise communication entre Français et Coréens'],
              ['empReview_14953909', "Le groupe n'a aucune adaptabilité aux autres cultures"],
              ['empReview_49723615', 'It is a Korean company, so it is not a very diverse place to work'],
              ['empReview_22019537', 'Korean mindset. Hierarchical. Lack of flexibility. Not a true global company'],
              ['empReview_24190097', 'Cultural difference between Koreans and Americans'],
              ['empReview_80432305', 'things said that are not okay in the Western corporate world'],
              ['empReview_35600740', 'Not inclusive. Speak mostly Korean in the office'],
              ['empReview_41261268', 'Must be an expat or Korean to step up the corporate ladder'],
              ['empReview_47769990', 'culture differences, top to bottom mentality'],
              ['empReview_74056743', 'culture internationale faible (Paris)'],
              ['empReview_96241726', 'Korean expats portray sexism without shame (New York)'],
              ['empReview_96301830', 'work culture mirrors Korea, leaders not people-oriented (Toronto)'],
              ['empReview_83689203', 'Opportunities only for Koreans with poor English (Toronto)'],
              ['empReview_87328025', "if you aren't korean, tough to move up (Brea, CA)"],
              ['empReview_80833892', 'as a foreigner it works against you (Seoul)'],
              ['empReview_83222166', 'Too much reports, very Korean style']
            ].map(([id, text], i) => (
              <tr key={id} className={i % 2 === 0 ? 'bg-red-50' : 'bg-white'}>
                <td className="border p-2 font-mono text-xs">{id}</td>
                <td className="border p-2">{text}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-3xl font-bold text-slate-800 mb-8 border-b-2 pb-3 mt-12">
          Communication HQ Korea - Succursales (14 avis)
        </h2>
        
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-orange-600 text-white">
              <th className="border p-2 text-left w-40">ID Review</th>
              <th className="border p-2 text-left">Citation</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['empReview_28070631', 'Trop cadrée par la maison mère'],
              ['empReview_73071777', 'HQ in Korea trying to dictate the US office'],
              ['empReview_17141000', 'difficulty in communication with HQ in Seoul'],
              ['empReview_1714482', 'Narrow Culture barrier with HQ'],
              ['empReview_43996313', 'Communication barriers with Korean higher management (Singapore)'],
              ['empReview_77359790', 'sometimes language is a barrier (Ho Chi Minh)'],
              ['empReview_61972501', 'communication barrier is challenging (Manila)'],
              ['empReview_99162055', 'no fair opportunity to visit HQ (Kuala Lumpur)'],
              ['empReview_92517690', 'HQ requires lots of reporting (Melbourne)'],
              ['empReview_73352384', 'Managing local, RHQ and HQ expectations is confusing'],
              ['empReview_94466648', 'Multi initiatives from HQ and RHQ (Kuala Lumpur)'],
              ['empReview_70499984', 'rarely wants to research local market'],
              ['empReview_64436749', 'communication with HQ and local market is weak'],
              ['empReview_26560064', 'Not many nice people, no one really teaches you']
            ].map(([id, text], i) => (
              <tr key={id} className={i % 2 === 0 ? 'bg-orange-50' : 'bg-white'}>
                <td className="border p-2 font-mono text-xs">{id}</td>
                <td className="border p-2">{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Page 5: Aspects positifs */}
      <div className="page-break mt-12">
        <h2 className="text-3xl font-bold text-green-600 mb-8 border-b-2 border-green-600 pb-3">
          Aspects positifs - Sélection représentative (24 avis)
        </h2>
        
        <div className="grid grid-cols-1 gap-4">
          {[
            { cat: 'Équipes locales collaboratives', items: [
              ['empReview_99846451', 'Good exposure to international standards, supportive team (Toronto)'],
              ['empReview_77831171', 'amazing collaborative environment'],
              ['empReview_12610412', 'very horizontal leadership structure'],
              ['empReview_14170392', 'Horizontal communication culture, express opinions freely'],
              ['empReview_45130729', 'friendly, very few political issues (Kuala Lumpur)']
            ]},
            { cat: 'Culture d\'entreprise valorisante', items: [
              ['empReview_62661734', 'culture is infectious! care deeply about wellbeing (Canada)'],
              ['empReview_82332552', 'collaboration, customer first, global (Seoul)'],
              ['empReview_64356340', 'friendly, diverse coworkers, management accessible']
            ]},
            { cat: 'Opportunités d\'apprentissage', items: [
              ['empReview_2242422', 'career opportunities to work overseas'],
              ['empReview_19618672', 'perfect for cosmetic and marketing learning (Seoul)'],
              ['empReview_8166212', 'Very welcoming, helpful supervisor']
            ]}
          ].map(section => (
            <div key={section.cat} className="border-2 border-green-500 rounded-lg p-4">
              <h3 className="text-lg font-bold text-green-700 mb-3">{section.cat}</h3>
              <table className="w-full text-sm">
                <tbody>
                  {section.items.map(([id, text]) => (
                    <tr key={id} className="border-b border-green-200 last:border-0">
                      <td className="py-2 pr-3 font-mono text-xs text-slate-600 w-40">{id}</td>
                      <td className="py-2 text-slate-700">{text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        {/* Conclusion */}
        <div className="mt-12 bg-slate-100 p-8 rounded-lg border-l-4 border-blue-600">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">📌 Conclusion</h3>
          <ul className="space-y-3 text-slate-700 leading-relaxed">
            <li>• <strong>4 problématiques de gravité haute</strong> sur 7 identifiées</li>
            <li>• <strong>Ratio 65/35</strong> en défaveur des pratiques interculturelles</li>
            <li>• <strong>Dichotomie nette</strong> : équipes locales appréciées vs structure corporate problématique</li>
            <li>• <strong>Recommandation</strong> : Formation interculturelle obligatoire pour expatriés, autonomie accrue des filiales</li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        @media print {
          .page-break {
            page-break-after: always;
          }
        }
      `}</style>
    </div>
  );
};

export default AmorepacificPDFReport;