import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  normalizePath,
  splitLocation,
  toHref,
  isRouterLink,
  publicAsset,
  SITE_BASE,
} from "../router/router";
import { getRoute, getAllRoutes } from "../router/routes";

describe("normalizePath", () => {
  it("strips the /Mybill base prefix", () => {
    assert.equal(normalizePath("/Mybill/lesco-bill/"), "/lesco-bill");
    assert.equal(normalizePath("/Mybill"), "/");
    assert.equal(normalizePath("/Mybill/"), "/");
  });
  it("strips trailing slashes and /index.html", () => {
    assert.equal(normalizePath("/lesco-bill/"), "/lesco-bill");
    assert.equal(normalizePath("/lesco-bill/index.html"), "/lesco-bill");
    assert.equal(normalizePath("/"), "/");
  });
  it("leaves root-relative paths alone", () => {
    assert.equal(normalizePath("/iesco-bill"), "/iesco-bill");
  });
});

describe("splitLocation", () => {
  it("splits path and query", () => {
    assert.deepEqual(splitLocation("/lesco-bill/?ref=04141112345678"), {
      path: "/lesco-bill",
      search: "?ref=04141112345678",
    });
    assert.deepEqual(splitLocation("/"), { path: "/", search: "" });
  });
});

describe("toHref", () => {
  it("prefixes internal paths with the Pages base", () => {
    assert.equal(toHref("/lesco-bill/"), `${SITE_BASE}/lesco-bill/`);
    assert.equal(toHref("/"), `${SITE_BASE}/`);
  });
});

describe("publicAsset", () => {
  it("normalizes logo paths to the absolute Pages URL", () => {
    assert.equal(publicAsset("/logos/lesco-logo.png"), "/Mybill/logos/lesco-logo.png");
    assert.equal(publicAsset("./logos/lesco-logo.png"), "/Mybill/logos/lesco-logo.png");
    assert.equal(publicAsset("logos/lesco-logo.png"), "/Mybill/logos/lesco-logo.png");
  });
});

describe("isRouterLink", () => {
  it("accepts internal page links", () => {
    assert.equal(isRouterLink("/Mybill/lesco-bill/"), true);
    assert.equal(isRouterLink("/lesco-bill/"), true);
  });
  it("rejects assets, files, anchors and external links", () => {
    assert.equal(isRouterLink("/assets/index-abc.js"), false);
    assert.equal(isRouterLink("/logos/lesco-logo.png"), false);
    assert.equal(isRouterLink("/sitemap.xml"), false);
    assert.equal(isRouterLink("#main-content"), false);
    assert.equal(isRouterLink("https://bill.pitc.com.pk"), false);
    assert.equal(isRouterLink("mailto:a@b.com"), false);
  });
});

describe("route registry", () => {
  it("always has a home route", () => {
    assert.ok(getRoute("/"));
    assert.equal(getRoute("/")?.kind, "home");
    assert.equal(getRoute("/Mybill/")?.kind, "home");
  });
  it("lists at least the home route", () => {
    assert.ok(getAllRoutes().length >= 1);
  });
});
