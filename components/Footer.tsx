import { profile } from "@/lib/profile";
export default function Footer() {
  return (
    <footer>
      <div className="footer">
        © {new Date().getFullYear()} {profile.name}
      </div>
    </footer>
  );
}
