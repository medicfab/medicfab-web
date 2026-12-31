/**
 * Pruebas de la lógica del carrito. Ejecutar con: npm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { clampQuantity, lineFor, orderMessage, summarize } from "@/lib/cart";
import { getProduct } from "@/lib/products";

const vitC = getProduct("vitamina-c-pascorbin");

test("Vitamina C: precio unitario sin promoción", () => {
  assert.equal(lineFor(vitC, 1).total, 60.5);
  assert.equal(lineFor(vitC, 10).total, 605);
  assert.equal(lineFor(vitC, 10).bundleSavings, 0);
});

test("Vitamina C: 11 unidades por S/ 605", () => {
  const line = lineFor(vitC, 11);
  assert.equal(line.total, 605);
  assert.equal(line.regularTotal, 665.5);
  assert.equal(line.bundleSavings, 60.5);
});

test("Vitamina C: promoción + unidades sueltas y doble paquete", () => {
  assert.equal(lineFor(vitC, 12).total, 665.5); // 605 + 60.50
  assert.equal(lineFor(vitC, 22).total, 1210); // 2 × 605
  assert.equal(lineFor(vitC, 23).total, 1270.5);
});

test("productos con oferta usan el precio actual", () => {
  assert.equal(lineFor(getProduct("neurobion-dc-10000"), 2).total, 170);
});

test("producto con precio a consultar no suma al total", () => {
  const s = summarize([
    { slug: "lidocaina-new-stetic", quantity: 3 },
    { slug: "dolo-neurobion", quantity: 1 },
  ]);
  assert.equal(s.total, 95);
  assert.equal(s.count, 4);
  assert.equal(s.hasUnpricedItems, true);
});

test("ignora productos que ya no existen y limita cantidades", () => {
  const s = summarize([
    { slug: "no-existe", quantity: 1 },
    { slug: "tone-girl", quantity: 500 },
  ]);
  assert.equal(s.lines.length, 1);
  assert.equal(s.lines[0].quantity, 99);
  assert.equal(clampQuantity(0), 1);
  assert.equal(clampQuantity(Number.NaN), 1);
  assert.equal(clampQuantity(2.7), 2);
});

test("mensaje de pedido para WhatsApp", () => {
  const s = summarize([
    { slug: "vitamina-c-pascorbin", quantity: 11 },
    { slug: "neurobion-dc-10000", quantity: 2 },
  ]);
  const msg = orderMessage(s, {
    name: " Juan Pérez ",
    city: "Arequipa",
    note: "",
  });
  assert.equal(
    msg,
    [
      "Hola MEDIC FAB, quiero hacer este pedido:",
      "",
      "• 11 × Vitamina C — S/ 605.00 (promoción 11 por S/ 605.00)",
      "• 2 × Neurobión DC 10000 — S/ 170.00",
      "",
      "Total: S/ 775.00",
      "Nombre: Juan Pérez",
      "Envío a: Arequipa",
    ].join("\n"),
  );
});

test("caja x 4 viales: precio de caja y mensaje", () => {
  const p = getProduct("tirze-15mg-tg15");
  assert.equal(lineFor(p, 1).total, 200);
  assert.equal(lineFor(p, 3).total, 600);
  assert.equal(lineFor(p, 4).total, 650);
  assert.equal(lineFor(p, 4).bundleSavings, 150);
  assert.equal(lineFor(p, 5).total, 850);
  assert.equal(lineFor(p, 8).total, 1300);
  const msg = orderMessage(summarize([{ slug: p.slug, quantity: 4 }]), {
    name: "",
    city: "",
    note: "",
  });
  assert.ok(
    msg.includes("4 × Tirze 15 mg — S/ 650.00 (caja x 4 viales a S/ 650.00)"),
    msg,
  );
});

test("los productos agotados no entran al pedido", () => {
  const summary = summarize([
    { slug: "off-extra-duracion-repelente-liquido", quantity: 2 },
    { slug: "off-family-repelente-aerosol", quantity: 1 },
  ]);
  assert.deepEqual(
    summary.lines.map((l) => l.product.slug),
    ["off-family-repelente-aerosol"],
  );
  assert.equal(summary.total, 60);
});
