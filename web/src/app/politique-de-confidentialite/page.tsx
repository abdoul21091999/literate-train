import { ShieldCheck, Database, Share2, Lock, UserCheck, Mail } from "lucide-react";

const SECTIONS = [
  {
    title: "Données que nous collectons",
    icon: Database,
    body: "Nom complet, numéro de téléphone, email et mot de passe (chiffré) lors de l'inscription. Photo de profil si vous en ajoutez une. Détails des trajets que vous publiez ou réservez (villes, dates, prix, nombre de places). Aucune localisation GPS en continu n'est collectée — seulement les villes de départ et d'arrivée que vous choisissez.",
  },
  {
    title: "Comment nous utilisons ces données",
    icon: UserCheck,
    body: "Pour créer et sécuriser votre compte, afficher votre profil aux autres utilisateurs (nom, photo, note), traiter vos réservations et paiements, et vous contacter au sujet d'un trajet. Nous ne vendons jamais vos données à des tiers.",
  },
  {
    title: "Partage avec des prestataires",
    icon: Share2,
    body: "Vos données sont hébergées par Supabase (base de données et authentification) et Vercel (hébergement du site). Les paiements sont traités par PayTech (Wave, Orange Money) — SenTrajet ne stocke jamais vos identifiants Mobile Money ou coordonnées bancaires, cela passe directement par PayTech.",
  },
  {
    title: "Sécurité",
    icon: Lock,
    body: "Les mots de passe sont chiffrés et jamais stockés en clair. L'accès à vos données est protégé par des règles de sécurité strictes (Row Level Security) : un utilisateur ne peut modifier que ses propres trajets et réservations.",
  },
  {
    title: "Vos droits",
    icon: ShieldCheck,
    body: "Vous pouvez à tout moment demander la correction ou la suppression de votre compte et de vos données en nous contactant. La suppression du compte entraîne la suppression de votre profil, photo et historique de trajets.",
  },
];

export default function PolitiqueDeConfidentialitePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <ShieldCheck size={22} strokeWidth={2.25} className="text-brand" />
          Politique de confidentialité
        </h1>
        <p className="mt-1 text-sm text-muted">
          SenTrajet — dernière mise à jour : décembre 2026
        </p>
      </div>

      {SECTIONS.map((s, i) => (
        <div
          key={s.title}
          className="card-elevated animate-fade-up rounded-2xl border border-border bg-surface p-5"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <h2 className="flex items-center gap-2 font-bold">
            <s.icon size={16} strokeWidth={2.25} className="text-brand" />
            {s.title}
          </h2>
          <p className="mt-2 text-sm text-muted">{s.body}</p>
        </div>
      ))}

      <div className="card-elevated rounded-2xl border border-border bg-surface p-5">
        <h2 className="flex items-center gap-2 font-bold">
          <Mail size={16} strokeWidth={2.25} className="text-brand" />
          Nous contacter
        </h2>
        <p className="mt-2 text-sm text-muted">
          Pour toute question sur vos données personnelles ou pour demander
          la suppression de votre compte, contactez-nous via la page{" "}
          <a href="/business-plan" className="font-semibold text-brand hover:underline">
            à propos
          </a>{" "}
          du service ou par email à l&apos;adresse indiquée dans l&apos;application.
        </p>
      </div>
    </div>
  );
}
