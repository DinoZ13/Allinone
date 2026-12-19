function Menu() {
    return (
        <section id="menu" className="menu">
            <h2>Our Menu 🍽️</h2>

            <div className="menu-container">

                <div className="menu-card">
                    <h3>🍕 Pizza</h3>
                    <p>Rs 199</p>
                </div>

                <div className="menu-card">
                    <h3>🍔 Burger</h3>
                    <p>Rs 149</p>
                </div>

                <div className="menu-card">
                    <h3>🥪 Sandwich</h3>
                    <p>Rs 99</p>
                </div>

                <div className="menu-card">
                    <h3>🍟 French Fries</h3>
                    <p>Rs 89</p>
                </div>

                <div className="menu-card">
                    <h3>🥤 Coke</h3>
                    <p>Rs 79</p>
                </div>

            </div>
        </section>
    );
}

export default Menu;