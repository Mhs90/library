import './style.css'
import Link from "next/link"

export default function Header() {
    return (
        <header>
            <div className="logo">📚 Library</div>
            <nav>
                <Link href="/">Home</Link>
                <Link href="/categories">Categories</Link>
            </nav>
        </header>
    )
}
