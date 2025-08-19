

const Footer = () => (
  <footer style={{ background: '#222', color: '#fff', padding: '20px 0', textAlign: 'center' }}>
    <div>
      <p>&copy; {new Date().getFullYear()} Ecomearce Project. All rights reserved.</p>
     <nav>
        <a href="/about" style={{ color: '#fff', margin: '0 10px' }}>About</a>
        <a href="/contact" style={{ color: '#fff', margin: '0 10px' }}>Contact</a>
       <a href="/privacy" style={{ color: '#fff', margin: '0 10px' }}>Privacy Policy</a>
   </nav>
   </div>
</footer>
);

export default Footer;