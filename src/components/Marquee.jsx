export default function Marquee() {
    const items = [
      '✦ CBSE Affiliated',
      '✦ Admission Open 2025–26',
      '✦ Value Based Education',
      '✦ Free Karate & Taekwondo',
      '✦ Excellence Since 2010',
      '✦ 800+ Happy Students',
      '✦ 30+ Expert Teachers',
      '✦ Pre-Nursery to Class XII',
    ]
  
    const doubled = [...items, ...items]
  
    return (
      <div
        className="overflow-hidden py-3"
        style={{ background: '#c9a84c' }}
      >
        <div
          className="flex gap-16 whitespace-nowrap"
          style={{
            animation: 'marquee 25s linear infinite',
            width: 'max-content',
          }}
        >
          {doubled.map((item, i) => (
            <span
              key={i}
              className="text-navy font-bold text-xs tracking-widest uppercase flex-shrink-0"
            >
              {item}
            </span>
          ))}
        </div>
  
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    )
  }