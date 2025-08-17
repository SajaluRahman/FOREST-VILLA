export default function ContactInfo() {
  return (
    <div className="contact-info">
      <h1 className="font-playfair text-[3.5rem] text-[#d4af37] mb-8">Begin Your Forest Journey</h1>
      <p className="text-[#ccc] text-[1.3rem] mb-10 leading-8">
        Ready to discover your perfect forest sanctuary? Our team of specialists is here to guide you through every step of finding and creating your luxury forest villa.
      </p>
      <div className="contact-details space-y-6">
        <div className="contact-item flex items-center gap-4 mb-6">
          <span className="text-[1.5rem] text-[#d4af37]">📍</span>
          <div>
            <p>
              <strong>Forest Villa Headquarters</strong>
              <br />
              1250 Redwood Heights Drive
              <br />
              Marin County, California 94920
            </p>
          </div>
        </div>
        <div className="contact-item flex items-center gap-4 mb-6">
          <span className="text-[1.5rem] text-[#d4af37]">📞</span>
          <div>
            <p>
              <strong>Sales & Inquiries</strong>
              <br />
              +1 (415) 555-VILLA
              <br />
              Mon-Sat: 9 AM - 7 PM PST
            </p>
          </div>
        </div>
        <div className="contact-item flex items-center gap-4 mb-6">
          <span className="text-[1.5rem] text-[#d4af37]">✉️</span>
          <div>
            <p>
              <strong>Email</strong>
              <br />
              luxury@forestvilla.com
              <br />
              design@forestvilla.com
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}