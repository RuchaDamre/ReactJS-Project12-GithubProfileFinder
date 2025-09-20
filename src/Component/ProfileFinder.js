import React from "react";
import './profile.css';

function ProfileFinder() {

    const [userName, setUserName] = React.useState('ruchadamre');
    const [user, setUser] = React.useState({});
    const [status, setStatus] = React.useState(false);
    const [err, setErr] = React.useState('');

    async function fetchData() {
        setStatus(true);
        const response = await fetch(`https://api.github.com/users/${userName}`);
        const json = await response.json();
        if (response.ok) {
            setUser(json);
            setUserName('');
        }
        else {
            setErr(json.message);
        }
        setStatus(false);
    }

    React.useEffect(() => {
        fetchData();
    }, []);

    function handleClick(e) {
        e.preventDefault();
        fetchData();
    }

    return (
        <main>
            <h2>Github Profile Finder</h2>
            <form onSubmit={handleClick}>
                <input type="text" id="name" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Search Github Username..." />
                <button>Search</button>
            </form>
            {status ? (<p>Loading...</p>) : (<section>
                <img id='user-img' src={`${user.avatar_url}`} alt="user-img" />
                <div className="user-info">
                    <a href={`${user.html_url}`} target="_blank" rel="noopener noreferrer">{user.login}</a>
                    <p>User joined on {new Date(user.created_at).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric"
                    })}</p>
                </div>
                <p>Public Repos : {user.public_repos}</p>
                <p>Followers : {user.followers}</p>
                <p>Following : {user.following}</p>
            </section>)}
            <p>{err}</p>
        </main>
    )
}

export default ProfileFinder;