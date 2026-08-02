import './style.css'
import Link from "next/link"

export default function Footer() {
    return (
        <footer>
            <div className="footer-container">
                <div className="footer-about">
                    <h2>📚 Library</h2>
                    <p>
                        Discover thousands of books and explore new knowledge every day.
                    </p>
                </div>
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link href="/">Home</Link>
                    <Link href="/categories">Categories</Link>
                </div>
                <div className="footer-contact">
                    <h3>Contact</h3>
                    <p>Email: sanavi.mohammad90@gmail.com</p>
                    <p>Phone: +98 0930 658 8069</p>
                </div>
            </div>
            <div className="copyright">
                © 2026 Library. All rights reserved.
            </div>
        </footer>
    )
}
