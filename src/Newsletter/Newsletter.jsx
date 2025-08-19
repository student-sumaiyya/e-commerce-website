import  './Newsletter.css'

const Newsletter = () => {
  return (
    <div className="Newsletter">
      <h1>Get Exclusive Offers On Your Email </h1>
      <p>Subscribe to Our newsletter ans stay updataed</p>
      <div>
        <input type="email"  placeholder='Your Email id' />
        <button>Subscribe</button>
      </div>
    </div>
  );
};

export default Newsletter;