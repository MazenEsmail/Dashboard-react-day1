function MainPage() {
    return (
        <>
            <div className="nav">
                <div className="top">
                    <div className="right">
                        <i className="fa-solid fa-magnifying-glass" />
                        <input type="text" placeholder />
                    </div>
                    <div className="left">
                        <i className="fa-solid fa-bell" />
                        <img src="src/assets/picture12.png" alt="user image" />
                        <span>Mazen Esmail</span>
                    </div>
                </div>
                <div className="bottom">
                    <div style={{ display: 'flex', paddingLeft: 30, width: '50%' }}>
                        <img src="src/assets/picture12.png" alt="user image" />
                        <span style={{ display: 'grid', marginLeft: 30 }}>
                            <span>hi there ,</span>
                            <h3>Mazen Esmail (@mazen)</h3>
                        </span>
                    </div>
                    <div style={{ display: 'flex', width: '50%', alignItems: 'center', justifyContent: 'center' }}>
                        <button>New</button>
                        <button>Upload</button>
                        <button>Share</button>
                    </div>
                </div>
            </div>
            <div className="body">
                <div className="projects-section">
                    <h3 style={{ paddingBottom: 30 }}>Your Projects</h3>
                    <div className="project-cards">
                        <div className="card">
                            <h3>Super Cool Project</h3>
                            <p>Sed tempus ut lacus ut scelerisque. Suspendisse sollicitudin nibh erat, id facilisis
                                felis accumsan nec.</p>
                            <div className="card-icons">
                                <i className="fa-regular fa-star" />
                                <i className="fa-regular fa-eye" />
                                <i className="fa-regular fa-lightbulb" />
                            </div>
                        </div>
                        <div className="card">
                            <h3>Less Cool Project</h3>
                            <p>Nullam condimentum ipsum ut lectus vehicula consectetur. Quisque sed dolor tincidunt...
                            </p>
                            <div className="card-icons">
                                <i className="fa-regular fa-star" />
                                <i className="fa-regular fa-eye" />
                                <i className="fa-regular fa-lightbulb" />
                            </div>
                        </div>
                        <div className="card">
                            <h3>Impossible App</h3>
                            <p>In hac habitasse platea dictumst. Vivamus dictum rutrum arcu...</p>
                            <div className="card-icons">
                                <i className="fa-regular fa-star" />
                                <i className="fa-regular fa-eye" />
                                <i className="fa-regular fa-lightbulb" />
                            </div>
                        </div>
                        <div className="card">
                            <h3>Easy Peasy App</h3>
                            <p>Etiam cursus eros ac efficitur fringilla. Vestibulum dignissim urna eget accumsan
                                aliquam...</p>
                            <div className="card-icons">
                                <i className="fa-regular fa-star" />
                                <i className="fa-regular fa-eye" />
                                <i className="fa-regular fa-lightbulb" />
                            </div>
                        </div>
                        <div className="card">
                            <h3>Ad Blocker</h3>
                            <p>Quisque eget rutrum nisl. Nam augue justo, cursus vitae metus vel...</p>
                            <div className="card-icons">
                                <i className="fa-regular fa-star" />
                                <i className="fa-regular fa-eye" />
                                <i className="fa-regular fa-lightbulb" />
                            </div>
                        </div>
                        <div className="card">
                            <h3>Money Maker</h3>
                            <p>Praesent convallis, libero quis congue elementum, nunc ante faucibus sapien...</p>
                            <div className="card-icons">
                                <i className="fa-regular fa-star" />
                                <i className="fa-regular fa-eye" />
                                <i className="fa-regular fa-lightbulb" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="side-widgets">
                    {/* Announcements */}
                    <div className="widget announcements">
                        <h3>Announcements</h3>
                        <div className="announcement-item">
                            <strong>Site Maintenance</strong>
                            <p>Vestibulum condimentum tellus lacus, in accumsan elit maximus ac...</p>
                            <hr />
                        </div>
                        <div className="announcement-item">
                            <strong>Community Share Day</strong>
                            <p>Nam vel lectus tincidunt, rutrum nulla eu, ornare libero...</p>
                            <hr />
                        </div>
                        <div className="announcement-item">
                            <strong>Updated Privacy Policy</strong>
                            <p>Phasellus efficitur nisl eget consectetur...</p>
                            <hr />
                        </div>
                    </div>
                    {/* Trending */}
                    <div className="widget trending">
                        <h3>Trending</h3>
                        <div className="trending-item">
                            <img src="src/assets/picture12.png" alt="user avatar" />
                            <div>
                                <strong>@tegan</strong>
                                <p>World Peace Builder</p>
                            </div>
                        </div>
                        <div className="trending-item">
                            <img src="src/assets/picture12.png" alt="user avatar" />
                            <div>
                                <strong>@morgan</strong>
                                <p>Super Cool Project</p>
                            </div>
                        </div>
                        <div className="trending-item">
                            <img src="src/assets/picture12.png" alt="user avatar" />
                            <div>
                                <strong>@kendall</strong>
                                <p>Life Changing App</p>
                            </div>
                        </div>
                        <div className="trending-item">
                            <img src="src/assets/picture12.png" alt="user avatar" />
                            <div>
                                <strong>@alex</strong>
                                <p>No Traffic Maker</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MainPage;
