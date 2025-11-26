export default function FeatureCards() {
  const cards = [
    {
      title: 'Collaborate in realtime',
      description: 'Keep every conversation in sync use comments, messages, and project chats to stay on the same page.',
      icon: '🤝'
    },
    {
      title: 'Speaks your language',
      description: 'Set your language, currency, time, and date preferences for a seamless experience that feels truly local.',
      icon: '🌐'
    },
    {
      title: 'View things your way',
      description: 'Easily toggle between various views, including Kanban, cards, list, table, timeline, and calendar.',
      icon: '📊'
    }
  ]

  return (
    <section className="py-32 px-4 bg-white/50">
      <div className="max-w-[1072px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-beige-10 rounded-2xl p-8 hover:bg-beige-20 transition-colors"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-2xl">
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold text-neutral-30 mb-3">
                {card.title}
              </h3>
              <p className="text-neutral-20 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



