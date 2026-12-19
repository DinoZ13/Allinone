
import React, {useState} from 'react';

function Header() {

    const [search, setSearch] = useState("");
    const [language, setLanguage] = useState("English");

    function handleSearch() {
        if (search.trim() !== "") {
            alert("You searched for: " + search);
        }
    }

    return (
        <div className="header">

            {/* Logo */}
            <h2 className="logo">AllinOne.in</h2>

            {/* Location */}
            <div className="location">
                <span>📍</span>
                <div>
                    <p>Deliver to</p>
                    <h4>India</h4>
                </div>
            </div>

            {/* Search bar */}
            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search AllinOne.in"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={handleSearch}>
                    🔍
                </button>
            </div>

            {/* Language */}
            <div className="language">
                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >
                    <option value="English">English</option>
                    <option value="Tamil">தமிழ்</option>
                    <option value="Hindi">हिन्दी</option>
                </select>
            </div>

            {/* Sign in */}
            <div className="account">
                <p>Hello, sign in</p>
                <h4>Account & Lists</h4>
            </div>

            {/* Orders */}
            <div className="orders">
                <p>Returns</p>
                <h4>& Orders</h4>
            </div>

        </div>
    );
}

export default Header;

