export default function About({ lang, t }) {
  const facts = t('facts')
  const factsList = Array.isArray(facts) ? facts : []

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#1B3A2D] to-[#0D2B1E] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">{t('aboutTitle')}</h1>
          <p className="text-xl opacity-90">{t('aboutSubtitle')}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Main Description */}
        <div className="bg-white rounded-2xl shadow-lg p-10 mb-12">
          <p className="text-lg text-gray-700 leading-relaxed">
            {t('aboutDesc')}
          </p>
        </div>

        {/* Key Facts */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#1B3A2D] mb-8 text-center">
            {t('facts') ? '📚 ' : ''}Faits clés
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {factsList.map((fact, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow p-6 border-l-4 border-[#C9A600] hover:shadow-lg transition-shadow"
              >
                <p className="text-gray-700 font-medium">{fact}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Visit Section */}
        <div className="bg-gradient-to-r from-[#1B3A2D] to-[#0D2B1E] text-white rounded-2xl p-10 mb-12">
          <h2 className="text-3xl font-bold mb-6">✨ Pourquoi visiter Bursa ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold mb-3">Histoire Riche</h3>
              <p className="opacity-90">
                Première capitale de l'Empire ottoman avec 700 ans d'histoire fascinante.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-bold mb-3">Beauté Naturelle</h3>
              <p className="opacity-90">
                Le mont Uludağ majestueux et ses forêts verdoyantes toute l'année.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-3">Patrimoine Culturel</h3>
              <p className="opacity-90">
                300+ monuments historiques, mosquées magnifiques et traditions vivantes.
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: '📍', label: 'Monuments', value: '300+' },
            { icon: '🕌', label: 'Mosquées', value: '15+' },
            { icon: '🏨', label: 'Hôtels', value: '50+' },
            { icon: '👥', label: 'Visiteurs/an', value: 'Millions' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-[#C9A600]">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Best Times to Visit */}
        <div className="bg-white rounded-2xl shadow-lg p-10">
          <h2 className="text-3xl font-bold text-[#1B3A2D] mb-6">🗓️ Meilleure période pour visiter</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { season: 'Printemps (Avril-Mai)', desc: 'Fleurs en fleur, climat doux' },
              { season: 'Été (Juin-Août)', desc: 'Parfait pour la randonnée et les lacs' },
              { season: 'Automne (Sept-Oct)', desc: 'Couleurs magnifiques, moins de foule' },
              { season: 'Hiver (Nov-Mars)', desc: 'Ski à Uludağ, sources thermales chaudes' },
            ].map((item, idx) => (
              <div key={idx} className="p-4 border-2 border-[#C9A600] rounded-lg">
                <p className="font-bold text-[#1B3A2D] mb-2">{item.season}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
