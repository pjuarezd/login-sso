import { redirect } from "next/navigation"
import Image from "next/image"
import { auth, signOut } from "../../../auth"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const { name, email, image } = session.user

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <form
          action={async () => {
            "use server"
            await signOut({ redirectTo: "/login" })
          }}
        >
          <button type="submit" className="btn-signout">Sign out</button>
        </form>
      </header>

      <div className="dashboard-content">
        <div className="user-card">
          {image && (
            <Image
              src={image}
              alt={name ?? "User avatar"}
              width={80}
              height={80}
              className="avatar"
            />
          )}
          <div className="user-info">
            <h2>{name}</h2>
            <p>{email}</p>
          </div>
        </div>

        <div className="info-grid">
          <div className="info-item">
            <div className="info-label">Full name</div>
            <div className="info-value">{name ?? "—"}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Email address</div>
            <div className="info-value">{email ?? "—"}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Authentication provider</div>
            <div className="info-value">
              <span className="badge">Google</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
