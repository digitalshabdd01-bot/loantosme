import './Footer.css'
const groups = [['Products',['Personal Loan','Home Loan','Business Loan','Credit Cards','Investments']],['Tools & Calculators',['Loan EMI Calculator','Loan Eligibility Calculator','SIP Calculator','FD Calculator','Credit Card EMI Calculator']],['Resources',['Credit Score Guide','Loan Guide','Credit Card Guide','Investment Guide','Personal Finance Blog']],['Company',['About Us','Careers','Contact Us','Partner With Us','Press']]]
  export default function Footer() {return <footer className="footer">
    <div className="container">
      <div className="footer-main">
        <div className="footer-about">
          <a href="#top" className="footer-logo">paisabazaar®</a>
          <p>India's personal finance marketplace for loans, credit cards, investments and credit health.</p>
          <div className="socials">
            <a href="https://www.linkedin.com/company/paisabazaar/" aria-label="LinkedIn">in</a>
            <a href="https://www.instagram.com/paisabazaar/" aria-label="Instagram">◎</a>
            <a href="https://www.youtube.com/@Paisabazaar" aria-label="YouTube">▶</a>
            <a href="https://x.com/PaisaBazaar_in" aria-label="X">𝕏</a>
          </div>
        </div>{groups.map(([title,items])=>
        <div className="footer-group" key={title}>
          <h3>{title}</h3>{items.map(item=>
          <a key={item} href={title==='Tools & Calculators'?'#calculators':'#products'}>{item}</a>)}</div>)}</div>
      <div className="footer-bottom">
        <span>© 2025 Paisabazaar. All rights reserved.</span>
        <div>
          <a href="#top">Terms of Use</a>
          <a href="#top">Privacy Policy</a>
          <a href="#top">Grievance Redressal</a>
          <a href="#top">Site Map</a>
        </div>
      </div>
    </div>
  </footer>}
