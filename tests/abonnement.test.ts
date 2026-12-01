// node --test tests/*.test.ts (Node ≥ 23 : TypeScript sans compilation)
import { test } from "node:test";
import assert from "node:assert/strict";
import { lienRejoindre, lireOffre, prixMensuelTexte } from "../lib/abonnement.ts";

const APP = "https://app.methodtdm.com";

test("offre : programme_87 par défaut, abonnement seulement si demandé", () => {
  assert.equal(lireOffre(undefined), "programme_87");
  assert.equal(lireOffre("n'importe quoi"), "programme_87");
  assert.equal(lireOffre("abonnement"), "abonnement");
});

test("lien vers Rejoindre : garde ?ref et les UTM de l'adresse", () => {
  const u = new URL(lienRejoindre(APP, { recherche: "?ref=Gab_1&utm_source=ig&utm_campaign=bf&autre=x" }));
  assert.equal(u.origin + u.pathname, "https://app.methodtdm.com/rejoindre");
  assert.equal(u.searchParams.get("ref"), "Gab_1");
  assert.equal(u.searchParams.get("utm_source"), "ig");
  assert.equal(u.searchParams.get("utm_campaign"), "bf");
  assert.equal(u.searchParams.has("autre"), false);
});

test("sinon, le ref du cookie et les UTM gardés en session", () => {
  const u = new URL(lienRejoindre(APP, { recherche: "", ref: "Sam_2", utm: { utm_medium: "bio" } }));
  assert.equal(u.searchParams.get("ref"), "Sam_2");
  assert.equal(u.searchParams.get("utm_medium"), "bio");
});

test("un ref invalide n'est jamais transmis", () => {
  const u = new URL(lienRejoindre(APP, { recherche: "?ref=<script>" }));
  assert.equal(u.searchParams.has("ref"), false);
});

test("prix mensuel affiché depuis Stripe", () => {
  assert.equal(prixMensuelTexte(4900), "49 $/mois");
  assert.equal(prixMensuelTexte(4950), "49,50 $/mois");
  assert.equal(prixMensuelTexte(null), null);
});
