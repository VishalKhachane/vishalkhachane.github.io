import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { downloadVCard } from '../utils/vcard';
import resumePdf from '../assets/Vishal_Khachane_Resume.pdf';

const Contact = () => {
  const { personalInfo } = portfolioData;
  const cleanPhone = personalInfo.phone.replace(/[^+\d]/g, '');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const buildFormattedMessage = () => {
    const senderName = formData.name.trim() || 'Visitor';
    const senderEmail = formData.email.trim();
    const subjectLine = formData.subject.trim() || 'Portfolio Inquiry';
    const bodyLines = [
      `Hi Vishal,`,
      '',
      formData.message.trim(),
      '',
      `---`,
      `Name: ${senderName}`,
      ...(senderEmail ? [`Email: ${senderEmail}`] : []),
    ];
    return { subjectLine, bodyText: bodyLines.join('\n') };
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!formData.message.trim()) {
      setFormError('Please enter a message before sending.');
      return;
    }
    const { subjectLine, bodyText } = buildFormattedMessage();
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
  };

  const handleSendWhatsApp = () => {
    if (!formData.message.trim()) {
      setFormError('Please enter a message before sending.');
      return;
    }
    const { subjectLine, bodyText } = buildFormattedMessage();
    const waText = `*Subject:* ${subjectLine}\n\n${bodyText}`;
    const waUrl = `${personalInfo.socials.whatsapp}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const contactItems = [
    {
      label: 'WHATSAPP',
      value: 'Chat on WhatsApp',
      href: personalInfo.socials.whatsapp,
      external: true,
      iconBg: 'bg-[#25D366]/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 0c-6.627 0-11.996 5.373-11.996 12.001 0 2.115.548 4.186 1.59 5.998l-1.625 5.94 6.081-1.595c1.765.955 3.754 1.458 5.945 1.458 6.625 0 11.997-5.374 11.997-12 0-6.628-5.372-12.002-11.992-12.002zm0 22.06c-1.785 0-3.535-.48-5.068-1.387l-.36-.214-3.766.987.997-3.666-.235-.373c-1.002-1.594-1.528-3.428-1.528-5.347 0-5.551 4.519-10.068 10.071-10.068 5.55 0 10.068 4.517 10.068 10.067s-4.518 10.068-10.069 10.068zm5.525-7.545c-.302-.152-1.791-.884-2.067-.986-.276-.101-.477-.152-.679.151-.201.303-.781.986-.957 1.189-.176.202-.352.227-.654.076-1.545-.776-2.736-1.89-3.771-3.239-.23-.3-.024-.463.128-.614.135-.135.302-.353.453-.531.151-.177.202-.303.303-.504.101-.202.05-.38-.025-.531-.075-.152-.678-1.638-.929-2.242-.244-.59-.492-.51-.678-.519-.176-.01-.378-.01-.58-.01-.202 0-.528.076-.805.379-.276.303-1.055 1.034-1.055 2.522 0 1.488 1.08 2.926 1.232 3.128.151.202 2.133 3.255 5.166 4.563.721.312 1.283.498 1.724.638.724.23 1.384.197 1.9.119.584-.088 1.791-.732 2.043-1.439.252-.707.252-1.313.176-1.439-.075-.127-.276-.202-.579-.353z" />
        </svg>
      ),
    },
    {
      label: 'EMAIL',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      external: false,
      iconBg: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: 'PHONE',
      value: 'Call Now',
      href: `tel:${cleanPhone}`,
      external: false,
      iconBg: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
    {
      label: 'LINKEDIN',
      value: personalInfo.name,
      href: personalInfo.socials.linkedin,
      external: true,
      iconBg: 'bg-[#0077B5]/10 text-[#0077B5] group-hover:bg-[#0077B5] group-hover:text-white',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      label: 'GITHUB',
      value: 'github.com/vishalkhachane',
      href: personalInfo.socials.github,
      external: true,
      iconBg: 'bg-gray-900/10 dark:bg-white/10 text-midnight_text dark:text-white group-hover:bg-gray-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-gray-900',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      label: 'LOCATION',
      value: 'Pune, Maharashtra, India',
      href: null,
      external: false,
      iconBg: 'bg-primary/10 text-primary',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="section-padding bg-section dark:bg-darkmode relative overflow-hidden">
      <div className="container mx-auto max-w-6xl px-4 relative z-10">

        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase mb-4">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-midnight_text dark:text-white">
            Contact{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#26d0ce]">
              Me
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-[#26d0ce] rounded-full mx-auto mt-3 mb-4"></div>
          <p className="text-secondary dark:text-gray-300 font-medium max-w-2xl mx-auto text-base sm:text-lg">
            Available for Full Stack .NET engineering roles, technical interviews, and collaborative projects.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Contact Info Cards + Action Buttons */}
          <div className="lg:col-span-5 min-w-0 w-full space-y-3.5">
            {contactItems.map((item) => {
              const cardContent = (
                <div className="group bg-white dark:bg-darklight px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl border border-border dark:border-dark_border shadow-service hover:shadow-md hover:border-primary/40 transition-all duration-200 flex items-center gap-3.5 sm:gap-4">
                  <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex shrink-0 items-center justify-center transition-colors duration-200 ${item.iconBg}`}>
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold tracking-wider uppercase text-grey dark:text-gray-400">
                      {item.label}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-midnight_text dark:text-white break-all sm:break-words group-hover:text-primary transition-colors">
                      {item.value}
                    </p>
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="block"
                >
                  {cardContent}
                </a>
              ) : (
                <div key={item.label}>{cardContent}</div>
              );
            })}

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-darklight border border-border dark:border-dark_border text-midnight_text dark:text-white font-bold text-sm hover:border-primary hover:text-primary transition-all shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {copiedEmail ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3" />
                  )}
                </svg>
                {copiedEmail ? 'Copied!' : 'Copy Email'}
              </button>

              <button
                type="button"
                onClick={downloadVCard}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-darklight border border-border dark:border-dark_border text-midnight_text dark:text-white font-bold text-sm hover:border-primary hover:text-primary transition-all shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Save Contact
              </button>

              <a
                href={resumePdf}
                download="Vishal_Khachane_Resume.pdf"
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white font-bold text-sm shadow-md hover:shadow-lg hover:opacity-95 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Column: Send a Message Form */}
          <div className="lg:col-span-7 min-w-0 w-full bg-white dark:bg-darklight p-5 sm:p-8 rounded-3xl border border-border dark:border-dark_border shadow-service">
            <h3 className="text-xl sm:text-2xl font-extrabold text-midnight_text dark:text-white mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSendEmail} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-bold text-midnight_text dark:text-gray-200 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-section dark:bg-darkmode border border-border dark:border-dark_border text-midnight_text dark:text-white placeholder-grey/70 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-bold text-midnight_text dark:text-gray-200 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-section dark:bg-darkmode border border-border dark:border-dark_border text-midnight_text dark:text-white placeholder-grey/70 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-bold text-midnight_text dark:text-gray-200 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job opportunity / Freelance project / Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-section dark:bg-darkmode border border-border dark:border-dark_border text-midnight_text dark:text-white placeholder-grey/70 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-bold text-midnight_text dark:text-gray-200 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  className="w-full px-4 py-3 rounded-xl bg-section dark:bg-darkmode border border-border dark:border-dark_border text-midnight_text dark:text-white placeholder-grey/70 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm resize-y"
                />
              </div>

              {formError && (
                <p className="text-sm font-semibold text-red-500">{formError}</p>
              )}

              {/* Two Submit Buttons: Email & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-primary to-[#26d0ce] text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Send via Email
                </button>

                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.031 0c-6.627 0-11.996 5.373-11.996 12.001 0 2.115.548 4.186 1.59 5.998l-1.625 5.94 6.081-1.595c1.765.955 3.754 1.458 5.945 1.458 6.625 0 11.997-5.374 11.997-12 0-6.628-5.372-12.002-11.992-12.002zm0 22.06c-1.785 0-3.535-.48-5.068-1.387l-.36-.214-3.766.987.997-3.666-.235-.373c-1.002-1.594-1.528-3.428-1.528-5.347 0-5.551 4.519-10.068 10.071-10.068 5.55 0 10.068 4.517 10.068 10.067s-4.518 10.068-10.069 10.068zm5.525-7.545c-.302-.152-1.791-.884-2.067-.986-.276-.101-.477-.152-.679.151-.201.303-.781.986-.957 1.189-.176.202-.352.227-.654.076-1.545-.776-2.736-1.89-3.771-3.239-.23-.3-.024-.463.128-.614.135-.135.302-.353.453-.531.151-.177.202-.303.303-.504.101-.202.05-.38-.025-.531-.075-.152-.678-1.638-.929-2.242-.244-.59-.492-.51-.678-.519-.176-.01-.378-.01-.58-.01-.202 0-.528.076-.805.379-.276.303-1.055 1.034-1.055 2.522 0 1.488 1.08 2.926 1.232 3.128.151.202 2.133 3.255 5.166 4.563.721.312 1.283.498 1.724.638.724.23 1.384.197 1.9.119.584-.088 1.791-.732 2.043-1.439.252-.707.252-1.313.176-1.439-.075-.127-.276-.202-.579-.353z" />
                  </svg>
                  Send via WhatsApp
                </button>
              </div>

              {/* Privacy / No-Backend Note */}
              <p className="flex items-start gap-2 text-xs text-grey dark:text-gray-400 leading-relaxed pt-1">
                <svg className="w-4 h-4 shrink-0 mt-0.5 text-grey dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                  This form opens your default email application or WhatsApp with the subject and message pre-filled. Nothing is submitted to a server — no backend is used on this site.
                </span>
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
