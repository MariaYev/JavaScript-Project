function Sidebar() {
    return (
        <aside className="sidebar">
            <h2 className="sidebar-logo">Linkin Bank</h2>

            <nav className="sidebar-menu">
                <a href="#" className="nav-link active">
                    <span>🏠</span>
                    <span>Dashboard</span>
                </a>

                <a href="#" className="nav-link">
                    <span>💳</span>
                    <span>Bill Payment</span>
                </a>

                <a href="#" className="nav-link">
                    <span>📩</span>
                    <span>Mailbox</span>
                </a>
            </nav>
        </aside>
    );
}

export default Sidebar;
