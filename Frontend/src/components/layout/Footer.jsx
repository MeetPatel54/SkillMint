export default function Footer() {
  return (
    <footer className="flex flex-col gap-3 border-t border-slate-200/70 px-4 py-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
      <p>&copy; 2026 SkillMint</p>
      <div className="flex flex-wrap gap-4">
        <a href="/">Privacy</a>
        <a href="/">Terms</a>
        <a href="/">Contact</a>
      </div>
    </footer>
  )
}
