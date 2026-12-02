import styles from "./role-marquee.module.css";

export function RoleMarquee({ roles }: { roles: readonly string[] }) {
  return (
    <section className="shell" aria-label="Roles I am interested in">
      <div className={styles.strip} tabIndex={0}>
        {[false, true].map((duplicate) => (
          <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className={styles.group}>
            {roles.map((role) => <li key={role}>{role}</li>)}
          </ul>
        ))}
      </div>
    </section>
  );
}
