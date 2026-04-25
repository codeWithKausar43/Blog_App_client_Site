import Link from "next/link";

export default function AnalyticLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                <button ><Link href="/dashboard/analytics/monthly">Monthly</Link></button>
                <button ><Link href="/dashboard/analytics/weekly">Weekly</Link></button>
            </div>
            {children}
        </div>
    )
}
