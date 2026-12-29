"use client";

import { useState } from "react";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import type { ClinicService, HealthArticle, ServiceCategory } from "@/types/clinic";

export function AdminServicesTab({
  services,
  onChanged,
  onToast,
}: {
  services: ClinicService[];
  onChanged: () => Promise<void>;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [category, setCategory] = useState<ServiceCategory>("general");
  const [nameEn, setNameEn] = useState("");
  const [nameGu, setNameGu] = useState("");
  const [descEn, setDescEn] = useState("");
  const [descGu, setDescGu] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          name: { en: nameEn, gu: nameGu || nameEn },
          description: { en: descEn, gu: descGu || descEn },
          icon: "Stethoscope",
          isVisible: true,
          sortOrder: services.length + 1,
        }),
      });
      if (!res.ok) {
        const d = await res.json();
        onToast(d.error || "Unable to add service.", true);
        return;
      }
      setNameEn("");
      setNameGu("");
      setDescEn("");
      setDescGu("");
      onToast("Service added.");
      await onChanged();
    } finally {
      setSaving(false);
    }
  }

  async function toggleVisible(svc: ClinicService) {
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...svc, isVisible: !svc.isVisible }),
    });
    if (res.ok) {
      onToast(svc.isVisible ? "Service hidden." : "Service visible.");
      await onChanged();
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/services?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      onToast("Service removed.");
      await onChanged();
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-navy">Manage Healthcare Services</h2>
        <p className="mt-1 text-sm text-[#546b80]">
          Add, hide, or remove consultation services across your clinic categories.
        </p>
      </div>

      <form onSubmit={handleAdd} className="rounded-2xl border border-[#dce7e2] bg-white p-5 space-y-3">
        <h3 className="text-sm font-bold text-navy">Add New Consultation Service</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ServiceCategory)}
            className="field-input text-sm"
          >
            <option value="general">General Healthcare</option>
            <option value="skin_hair">Skin & Hair Care</option>
            <option value="child">Child Healthcare</option>
            <option value="homoeopathy">Homoeopathic Consultation</option>
            <option value="weight_management">Weight Management</option>
          </select>
          <input
            required
            placeholder="Service Name (English)"
            value={nameEn}
            onChange={(e) => setNameEn(e.target.value)}
            className="field-input text-sm"
          />
          <input
            placeholder="Service Name (Gujarati)"
            value={nameGu}
            onChange={(e) => setNameGu(e.target.value)}
            className="field-input text-sm"
          />
          <textarea
            required
            rows={2}
            placeholder="Consultation description (English — no cure guarantees)"
            value={descEn}
            onChange={(e) => setDescEn(e.target.value)}
            className="field-input text-sm sm:col-span-3"
          />
          <textarea
            rows={2}
            placeholder="Consultation description (Gujarati)"
            value={descGu}
            onChange={(e) => setDescGu(e.target.value)}
            className="field-input text-sm sm:col-span-3"
          />
        </div>
        <button type="submit" disabled={saving} className="btn-primary px-4 py-2 text-xs">
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </form>

      <div className="space-y-2.5">
        {services.map((svc) => (
          <div
            key={svc.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-[#dce7e2] bg-white px-4 py-3.5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-navy">{svc.name.en}</span>
                <span className="rounded-full bg-[#f0f6f4] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#476075]">
                  {svc.category.replace("_", " ")}
                </span>
                {svc.comingSoon && (
                  <span className="rounded-full bg-navy/10 px-2 py-0.5 text-[10px] font-bold text-navy">
                    Coming Soon
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-[#5a6f82]">{svc.name.gu}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => toggleVisible(svc)}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                {svc.isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                {svc.isVisible ? "Visible" : "Hidden"}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(svc.id)}
                className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminArticlesTab({
  articles,
  onChanged,
  onToast,
}: {
  articles: HealthArticle[];
  onChanged: () => Promise<void>;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [titleEn, setTitleEn] = useState("");
  const [titleGu, setTitleGu] = useState("");
  const [slug, setSlug] = useState("");
  const [categoryEn, setCategoryEn] = useState("Health Awareness");
  const [categoryGu, setCategoryGu] = useState("આરોગ્ય જાગૃતિ");
  const [excerptEn, setExcerptEn] = useState("");
  const [excerptGu, setExcerptGu] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [bodyGu, setBodyGu] = useState("");
  const [published, setPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanSlug =
        slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-") ||
        titleEn
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
      const res = await fetch("/api/admin/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: cleanSlug,
          category: { en: categoryEn, gu: categoryGu || categoryEn },
          title: { en: titleEn, gu: titleGu || titleEn },
          excerpt: { en: excerptEn, gu: excerptGu || excerptEn },
          content: {
            en: bodyEn
              .split("\n\n")
              .map((p) => p.trim())
              .filter(Boolean),
            gu: (bodyGu || bodyEn)
              .split("\n\n")
              .map((p) => p.trim())
              .filter(Boolean),
          },
          readTimeMinutes: 3,
          published,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || "Unable to save article.", true);
        return;
      }
      setTitleEn("");
      setTitleGu("");
      setSlug("");
      setExcerptEn("");
      setExcerptGu("");
      setBodyEn("");
      setBodyGu("");
      onToast(published ? "Article published to Health Blog." : "Draft saved.");
      await onChanged();
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(article: HealthArticle) {
    const res = await fetch("/api/admin/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...article, published: !article.published }),
    });
    if (res.ok) {
      onToast(article.published ? "Moved to draft." : "Published.");
      await onChanged();
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/articles?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      onToast("Article deleted.");
      await onChanged();
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-navy">Health Blog Articles</h2>
        <p className="mt-1 text-sm text-[#546b80]">
          Publish educational health awareness articles in English and Gujarati.
        </p>
      </div>

      <form onSubmit={handlePublish} className="rounded-2xl border border-[#dce7e2] bg-white p-5 space-y-3">
        <h3 className="text-sm font-bold text-navy">Create New Article</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            placeholder="Article Title (English)"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className="field-input text-sm"
          />
          <input
            placeholder="Article Title (Gujarati)"
            value={titleGu}
            onChange={(e) => setTitleGu(e.target.value)}
            className="field-input text-sm"
          />
          <input
            placeholder="URL slug (optional, e.g. seasonal-care-tips)"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="field-input text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              placeholder="Category (EN)"
              value={categoryEn}
              onChange={(e) => setCategoryEn(e.target.value)}
              className="field-input text-sm"
            />
            <input
              placeholder="Category (GU)"
              value={categoryGu}
              onChange={(e) => setCategoryGu(e.target.value)}
              className="field-input text-sm"
            />
          </div>
          <input
            required
            placeholder="Short summary excerpt (English)"
            value={excerptEn}
            onChange={(e) => setExcerptEn(e.target.value)}
            className="field-input text-sm sm:col-span-2"
          />
          <input
            placeholder="Short summary excerpt (Gujarati)"
            value={excerptGu}
            onChange={(e) => setExcerptGu(e.target.value)}
            className="field-input text-sm sm:col-span-2"
          />
          <textarea
            required
            rows={4}
            placeholder="Article body in English (separate paragraphs with a blank line)"
            value={bodyEn}
            onChange={(e) => setBodyEn(e.target.value)}
            className="field-input text-sm sm:col-span-2"
          />
          <textarea
            rows={4}
            placeholder="Article body in Gujarati (separate paragraphs with a blank line)"
            value={bodyGu}
            onChange={(e) => setBodyGu(e.target.value)}
            className="field-input text-sm sm:col-span-2"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="h-4 w-4 accent-emerald-brand"
            />
            Publish immediately
          </label>
          <button type="submit" disabled={saving} className="btn-primary px-4 py-2 text-xs">
            <Plus className="h-4 w-4" />
            Save Article
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {articles.map((article) => (
          <div
            key={article.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-[#dce7e2] bg-white p-4 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-bold text-navy">{article.title.en}</p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    article.published
                      ? "bg-emerald-brand-light text-emerald-brand"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {article.published ? "Published" : "Draft"}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#5a6f82]">
                /health-blog/{article.slug} • {article.publishedAt}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => togglePublish(article)}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                {article.published ? "Unpublish" : "Publish"}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(article.id)}
                className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
