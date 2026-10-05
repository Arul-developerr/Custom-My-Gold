import { useState } from "react";
import { Gem, Plus, Trash2 } from "lucide-react";
import {
  DashboardLayout,
  DashboardLink,
  DashboardFacts,
} from "../../components/dashboard/DashboardLayout";
import { useDashboardData } from "../../hooks/useDashboardData";
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { draftConfiguration, coinValidation } from "../../data/coinData";
import { newSavedDesign, restoreSavedDesign } from "../../data/dashboardData";
import { getOccasion } from "../../data/occasionData";
import type { SavedDesign } from "../../types/dashboard";

export function SavedDesigns() {
  const { dashboardAccount, updateDashboardAccount, coinDraft, setCoinDraft } =
    useDashboardData();
  const navigate = useMotionNavigate();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [removed, setRemoved] = useState<SavedDesign | null>(null);
  const current = draftConfiguration(coinDraft);
  const save = () => {
    const invalid = coinValidation(current);
    if (invalid) {
      setError(invalid);
      return;
    }
    if (
      dashboardAccount.savedDesigns.some(
        (design) => JSON.stringify(design.config) === JSON.stringify(current),
      )
    ) {
      setMessage("This draft is already in your saved designs.");
      return;
    }
    const design = newSavedDesign(
      current,
      crypto.randomUUID(),
      new Date().toISOString(),
    );
    updateDashboardAccount((account) => ({
      ...account,
      savedDesigns: [design, ...account.savedDesigns],
    }));
    setError("");
    setMessage("Your gold story has been saved.");
  };
  const open = (design: SavedDesign, to: string) => {
    setCoinDraft((draft) => restoreSavedDesign(draft, design.config));
    navigate(to);
  };
  return (
    <DashboardLayout
      title="Your saved gold stories"
      description="Save a design today. Return to its exact words, artwork and gold choices later."
    >
      <div className="dash-record">
        <p className="dash-eyebrow">CURRENT CRAFT DRAFT</p>
        <h2>{current.front.message || "Untitled draft"}</h2>
        <p>
          {getOccasion(current.occasion).label} · {current.purity} ·{" "}
          {current.weight} g
        </p>
        <div className="dash-form-actions">
          <button className="dash-primary" onClick={save}>
            <Plus size={17} aria-hidden="true" />
            Save current draft
          </button>
          <DashboardLink to="/personalized-coin" className="dash-secondary">
            Create / edit a coin
          </DashboardLink>
        </div>
      </div>
      {error && (
        <p role="alert" className="dash-error">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="dash-message is-success">
          {message}
        </p>
      )}
      {removed && (
        <div className="dash-message">
          Design removed.{" "}
          <button
            className="dash-text-link"
            onClick={() => {
              updateDashboardAccount((account) => ({
                ...account,
                savedDesigns: account.savedDesigns.some(
                  (item) => item.id === removed.id,
                )
                  ? account.savedDesigns
                  : [removed, ...account.savedDesigns],
              }));
              setRemoved(null);
              setMessage("Design restored.");
            }}
          >
            Undo
          </button>
        </div>
      )}
      <div className="dash-page-stack dash-record-list">
        {dashboardAccount.savedDesigns.length ? (
          dashboardAccount.savedDesigns.map((design) => (
            <article className="dash-record" key={design.id}>
              <p className="dash-eyebrow">
                {getOccasion(design.config.occasion).label} · SAVED DESIGN
              </p>
              <div className="dash-record-head">
                <h2>{design.name}</h2>
                <Gem size={23} strokeWidth={1.4} aria-hidden="true" />
              </div>
              <DashboardFacts
                items={[
                  {
                    label: "Purity / weight",
                    value: `${design.config.purity} · ${design.config.weight} g`,
                  },
                  {
                    label: "Back message",
                    value: design.config.back.message || "Artwork only",
                  },
                  {
                    label: "Saved",
                    value: design.createdAt
                      ? new Date(design.createdAt).toLocaleDateString("en-IN", {
                          timeZone: "Asia/Kolkata",
                        })
                      : "Saved locally",
                  },
                ]}
              />
              <div className="dash-record-actions">
                <button
                  className="dash-primary"
                  onClick={() => open(design, "/craft/preview")}
                >
                  View design
                </button>
                <button onClick={() => open(design, "/personalized-coin")}>
                  Edit in Craft
                </button>
                <button
                  className="dash-danger"
                  onClick={() => {
                    updateDashboardAccount((account) => ({
                      ...account,
                      savedDesigns: account.savedDesigns.filter(
                        (item) => item.id !== design.id,
                      ),
                    }));
                    setRemoved(design);
                    setMessage("Design removed from saved stories.");
                  }}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          ))
        ) : (
          <p className="dash-note">
            No saved designs yet. Save your current draft or make a new coin in
            Craft.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}
