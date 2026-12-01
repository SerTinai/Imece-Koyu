
import '../styles/Contact.css'

function Contact() {
  return (
    <section className="contact-section" id="iletisim">
      <div className="contact-container">
        <div className="contact-heading">
          <span className="contact-label">BİZİMLE İLETİŞİME GEÇİN</span>
          <h2>Birlikte <span>Bağ Kuralım</span></h2>
          <p>
            İmece Köyü hakkında merak ettiklerinizi, düşüncelerinizi
            ve önerilerinizi bizimle paylaşabilirsiniz.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>İletişim</h3>
            <p>Bizimle iletişime geçmek için e-posta gönderebilirsiniz.</p>

            <a href="mailto:williamrazor774@gmail.com">
              williamrazor774@gmail.com
            </a>
          </div>

          <form className="contact-form">
            <div className="contact-form-row">
              <input type="text" placeholder="Adınız Soyadınız" />
              <input type="email" placeholder="E-posta Adresiniz" />
            </div>

            <input type="text" placeholder="Konu" />

            <textarea
              placeholder="Mesajınızı buraya yazabilirsiniz..."
              rows={6}
            />

            <button type="button">Mesaj Gönder</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
