import heroImage from '../assets/hero.png';

function Hero() {
    return (
        <section
            className="hero-banner"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <h1 className="hero-title">Business YOUR SATISFACTION</h1>

            <p className="hero-tekst">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

            <button className="login">Login</button>
            <button className="register">Registeren</button>
        </section>
    );
}

export default Hero;