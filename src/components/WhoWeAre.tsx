
import '../styles/WhoWeAre.css'

const people = [
  {
    name: 'Zeynep Erbaşı',
    role: 'Turizm İşletmeciliği / Grafiker / İllüstratör',
    imagePosition: 'left',
    accounts: [
      { label: 'Instagram', url: 'https://www.instagram.com/agroturizmbungalov/' },
      { label: 'Instagram', url: 'https://www.instagram.com/farmaccbungalow/' },
    ],
  },
  {
    name: 'Muhammed Köroğlu',
    role: 'Backend Developer / IT Specialist',
    imagePosition: 'right',
    accounts: [
      { label: 'GitHub', url: 'https://github.com/SerTinai' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammed-k-b924a6405/' },
      { label: 'Instagram', url: 'https://www.instagram.com/5xr00t/' },
    ],
  },
]

export default function WhoWeAre() {
  return (
    <section className="who-we-are" id="biz-kimiz">
      <div className="who-background-grid" />

      <div className="who-container">
        <div className="who-heading">
          <span className="who-eyebrow">DOĞA · ÜRETİM · TEKNOLOJİ</span>
          <h2>Biz Kimiz?</h2>
          <p>
            Farklı yetenekleri, ortak bir üretim ve paylaşım anlayışında
            buluşturuyoruz.
          </p>
        </div>

        <div className="who-cards">
          {people.map((person) => (
            <article className="who-card" key={person.name}>
             <div className="who-photo">
                <img
                    src={
                        person.imagePosition === 'left'
                            ? '/images/zeynep.webp'
                            : '/images/muhammed.webp'
                    }
                    alt={person.name}
                />
            </div>

              <div className="who-info">
                <h3>{person.name}</h3>
                <p className="who-role">{person.role}</p>

                <div className="who-socials">
                  {person.accounts.map((account) => (
                    <a
                      key={account.url}
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{account.label}</span>
                      <span className="who-link-arrow">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
