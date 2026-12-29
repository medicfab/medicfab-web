/**
 * Pruebas del catálogo: categorías, ofertas y búsqueda.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { countByCategory, filterProducts, isCategoryId } from "@/lib/catalog";
import { CATEGORIES, PRODUCTS, bundleLabel, getProduct } from "@/lib/products";

const slugs = (list: { slug: string }[]) => list.map((p) => p.slug).sort();

test("todos los productos tienen categoría válida y presentación", () => {
  for (const p of PRODUCTS) {
    assert.ok(p.categories.length > 0, p.slug);
    assert.ok(p.categories.every(isCategoryId), p.slug);
    assert.ok(p.presentation.trim().length > 0, p.slug);
  }
});

test("sin filtros devuelve todo el catálogo", () => {
  assert.equal(filterProducts({}).length, PRODUCTS.length);
});

test("filtra por categoría", () => {
  assert.deepEqual(slugs(filterProducts({ category: "odontologia" })), [
    "kerr-herculite-precis",
    "lidocaina-new-stetic",
  ]);
  assert.deepEqual(slugs(filterProducts({ category: "vitaminas" })), [
    "birm-40mg-90-capsulas",
    "dolo-neurobion",
    "neurobion-dc-10000",
    "vitamina-c-pascorbin",
  ]);
  assert.deepEqual(slugs(filterProducts({ category: "peptidos" })), [
    "tirze-15mg-tg15",
  ]);
  assert.deepEqual(slugs(filterProducts({ category: "estetica" })), [
    "tone-girl",
  ]);
  assert.deepEqual(slugs(filterProducts({ category: "insumos-medicos" })), [
    "off-extra-duracion-repelente-liquido",
    "off-family-repelente-aerosol",
  ]);
});

test("ofertas = productos con precio anterior o promoción por paquete", () => {
  assert.deepEqual(slugs(filterProducts({ offersOnly: true })), [
    "dolo-neurobion",
    "neurobion-dc-10000",
    "tirze-15mg-tg15",
    "tirzepatida-zphcd",
    "tone-girl",
    "vitamina-c-pascorbin",
  ]);
});

test("búsqueda sin tildes ni mayúsculas", () => {
  assert.deepEqual(slugs(filterProducts({ query: "NEUROBION" })), [
    "dolo-neurobion",
    "neurobion-dc-10000",
  ]);
  assert.deepEqual(slugs(filterProducts({ query: "birm" })), [
    "birm-40mg-90-capsulas",
  ]);
  assert.deepEqual(slugs(filterProducts({ query: "pascorbin" })), [
    "vitamina-c-pascorbin",
  ]);
  assert.equal(filterProducts({ query: "producto inexistente xyz" }).length, 0);
});

test("búsqueda combinada con categoría", () => {
  assert.deepEqual(
    slugs(filterProducts({ category: "vitaminas", query: "vitamina c" })),
    ["vitamina-c-pascorbin"],
  );
});

test("conteo por categoría y etiqueta de promoción", () => {
  const counts = countByCategory();
  assert.equal(Object.keys(counts).length, CATEGORIES.length);
  assert.equal(counts.odontologia, 2);
  assert.equal(
    bundleLabel(getProduct("vitamina-c-pascorbin")),
    "Lleva 11 por S/ 605",
  );
  assert.equal(bundleLabel(getProduct("kerr-herculite-precis")), null);
});
