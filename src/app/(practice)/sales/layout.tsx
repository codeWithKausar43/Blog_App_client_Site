import Link from "next/link";


export default function PracticeLayout() {
    return (

        <div>
            <nav>
                <Link className="hover:underline" href="/development">Development</Link>
                <Link className="hover:underline" href="/settings">Settings</Link>
                <Link className="hover:underline" href="/marketing">Marketing</Link>
                <Link className="hover:underline" href="/sales">Sales</Link>
            </nav>
        </div>
    )
}
