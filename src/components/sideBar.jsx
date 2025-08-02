function SideBar() {
    return (
        <>
            <div>
                <h1>
                    <i className="bx  bx-dashboard" /> Dashoard
                </h1>
                <ul>
                    <li><i className="fa-solid fa-house" /> Home</li>
                    <li><i className="fa-solid fa-address-card" /> Profile</li>
                    <li><i className="fa-solid fa-message" /> Message</li>
                    <li><i className="fa-solid fa-clock" /> History</li>
                    <li><i className="fa-solid fa-file" /> Task</li>
                    <li><i className="fa-solid fa-user-group" /> Communities</li>
                </ul>
                <ul>
                    <li><i className="fa-solid fa-gear" /> Settings</li>
                    <li><i className="fa-solid fa-question" /> Support</li>
                    <li><i className="fa-solid fa-shield-halved" /> Privacy</li>
                </ul>
            </div>
        </>
    )
}

export default SideBar;
